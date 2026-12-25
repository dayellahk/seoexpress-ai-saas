export type CrawlerCategory = "answer" | "search" | "training";

export interface CrawlerSpec {
  id: string;
  userAgent: string;
  owner: string;
  category: CrawlerCategory;
  purpose: string;
}

export const CRAWLER_SPECS: CrawlerSpec[] = [
  // 7 Answer Bots
  { id: "oai-searchbot", userAgent: "OAI-SearchBot", owner: "OpenAI", category: "answer", purpose: "ChatGPT 即時網頁搜尋與品牌引用" },
  { id: "chatgpt-user", userAgent: "ChatGPT-User", owner: "OpenAI", category: "answer", purpose: "ChatGPT 使用者主動查詢連結檢索" },
  { id: "perplexitybot", userAgent: "PerplexityBot", owner: "Perplexity", category: "answer", purpose: "Perplexity AI 搜尋與即時摘要引用" },
  { id: "claudebot", userAgent: "ClaudeBot", owner: "Anthropic", category: "answer", purpose: "Claude 網頁擷取與推薦引用" },
  { id: "claude-searchbot", userAgent: "Claude-SearchBot", owner: "Anthropic", category: "answer", purpose: "Claude 即時搜尋回答索引" },
  { id: "google-cloudvertexbot", userAgent: "Google-CloudVertexBot", owner: "Google", category: "answer", purpose: "Gemini / Vertex AI 回答與企業搜尋" },
  { id: "duckassistbot", userAgent: "DuckAssistBot", owner: "DuckDuckGo", category: "answer", purpose: "AI 輔助摘要與即時回答" },

  // 2 Search Bots
  { id: "googlebot", userAgent: "Googlebot", owner: "Google", category: "search", purpose: "Google 自然搜尋與核心索引" },
  { id: "bingbot", userAgent: "Bingbot", owner: "Microsoft", category: "search", purpose: "Bing 搜尋與 Copilot 索引來源" },

  // 7 Training Bots
  { id: "gptbot", userAgent: "GPTBot", owner: "OpenAI", category: "training", purpose: "OpenAI 基礎模型訓練語料收集" },
  { id: "google-extended", userAgent: "Google-Extended", owner: "Google", category: "training", purpose: "Gemini 模型訓練與微調控制" },
  { id: "meta-externalagent", userAgent: "Meta-ExternalAgent", owner: "Meta", category: "training", purpose: "Meta AI 訓練與即時擷取" },
  { id: "bytespider", userAgent: "Bytespider", owner: "ByteDance", category: "training", purpose: "豆包 / TikTok AI 語料爬蟲" },
  { id: "ccbot", userAgent: "CCBot", owner: "Common Crawl", category: "training", purpose: "開放網路語料庫（多家 LLM 使用）" },
  { id: "applebot-extended", userAgent: "Applebot-Extended", owner: "Apple", category: "training", purpose: "Apple Intelligence 模型訓練控制" },
  { id: "amazonbot", userAgent: "Amazonbot", owner: "Amazon", category: "training", purpose: "Alexa 與 Amazon AI 回答訓練" },
];

export interface CrawlerEvalResult {
  crawler: CrawlerSpec;
  allowed: boolean;
  matchedAgent: string;
  matchedRule: string;
}

interface RuleGroup {
  agents: string[];
  rules: Array<{ type: "allow" | "disallow"; path: string }>;
}

export function normalizeDomainUrl(input: string): { origin: string; hostname: string } {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error("Please enter a valid domain or URL.");
  }
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const parsed = new URL(withProtocol);
  if (!parsed.hostname || !parsed.hostname.includes(".")) {
    throw new Error("Invalid domain name.");
  }
  return {
    origin: `${parsed.protocol}//${parsed.host}`,
    hostname: parsed.hostname.toLowerCase(),
  };
}

export function parseRobotsTxt(content: string): { groups: RuleGroup[]; sitemaps: string[] } {
  const groups: RuleGroup[] = [];
  const sitemaps: string[] = [];
  let currentGroup: RuleGroup | null = null;
  let seenRuleInGroup = false;

  const lines = content.split(/\r?\n/);
  for (const rawLine of lines) {
    const clean = rawLine.replace(/#.*$/, "").trim();
    if (!clean) continue;

    const colonIdx = clean.indexOf(":");
    if (colonIdx === -1) continue;

    const directive = clean.slice(0, colonIdx).trim().toLowerCase();
    const value = clean.slice(colonIdx + 1).trim();

    if (directive === "sitemap" && value) {
      sitemaps.push(value);
      continue;
    }

    if (directive === "user-agent") {
      if (!currentGroup || seenRuleInGroup) {
        currentGroup = { agents: [], rules: [] };
        groups.push(currentGroup);
        seenRuleInGroup = false;
      }
      if (value) {
        currentGroup.agents.push(value.toLowerCase());
      }
      continue;
    }

    if ((directive === "allow" || directive === "disallow") && currentGroup) {
      seenRuleInGroup = true;
      currentGroup.rules.push({ type: directive, path: value });
    }
  }

  return { groups, sitemaps };
}

function ruleMatchesRoot(rulePath: string): boolean {
  if (rulePath === "") return false;
  if (rulePath === "/" || rulePath === "/*") return true;
  return false;
}

export function evaluateCrawlerAccess(robotsContent: string, userAgent: string): {
  allowed: boolean;
  matchedAgent: string;
  matchedRule: string;
} {
  const { groups } = parseRobotsTxt(robotsContent);
  const target = userAgent.toLowerCase();

  // RFC 9309: exact product token match takes precedence over '*'
  const specificGroups = groups.filter((g) => g.agents.some((a) => a === target));
  const wildcardGroups = groups.filter((g) => g.agents.includes("*"));
  const applicable = specificGroups.length > 0 ? specificGroups : wildcardGroups;
  const matchedAgent = specificGroups.length > 0 ? userAgent : wildcardGroups.length > 0 ? "*" : "none";

  if (applicable.length === 0) {
    return { allowed: true, matchedAgent: "none", matchedRule: "Default Allow (no matching rule)" };
  }

  let bestLen = -1;
  let bestType: "allow" | "disallow" = "allow";
  let bestRuleStr = "Allow (no root restriction)";

  for (const group of applicable) {
    for (const rule of group.rules) {
      if (rule.type === "disallow" && rule.path === "") {
        // Disallow: (empty) explicitly allows everything
        if (bestLen < 0) {
          bestLen = 0;
          bestType = "allow";
          bestRuleStr = "Disallow: (empty -> Allow all)";
        }
        continue;
      }
      if (ruleMatchesRoot(rule.path)) {
        const len = rule.path.length;
        if (len > bestLen || (len === bestLen && rule.type === "allow")) {
          bestLen = len;
          bestType = rule.type;
          bestRuleStr = `${rule.type === "allow" ? "Allow" : "Disallow"}: ${rule.path}`;
        }
      }
    }
  }

  return {
    allowed: bestType === "allow",
    matchedAgent,
    matchedRule: bestRuleStr,
  };
}

export function evaluateAllCrawlers(robotsContent: string): {
  results: CrawlerEvalResult[];
  sitemaps: string[];
  summary: {
    answerAllowed: number;
    answerTotal: number;
    searchAllowed: number;
    searchTotal: number;
    trainingAllowed: number;
    trainingTotal: number;
  };
} {
  const { sitemaps } = parseRobotsTxt(robotsContent);
  const results: CrawlerEvalResult[] = CRAWLER_SPECS.map((crawler) => {
    const evalRes = evaluateCrawlerAccess(robotsContent, crawler.userAgent);
    return {
      crawler,
      ...evalRes,
    };
  });

  const count = (cat: CrawlerCategory) => {
    const group = results.filter((r) => r.crawler.category === cat);
    return {
      allowed: group.filter((r) => r.allowed).length,
      total: group.length,
    };
  };

  const answer = count("answer");
  const search = count("search");
  const training = count("training");

  return {
    results,
    sitemaps,
    summary: {
      answerAllowed: answer.allowed,
      answerTotal: answer.total,
      searchAllowed: search.allowed,
      searchTotal: search.total,
      trainingAllowed: training.allowed,
      trainingTotal: training.total,
    },
  };
}
