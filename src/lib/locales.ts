export const LOCALES = [
  { code: "zh-tw", label: "繁體中文", native: "繁體中文（台灣 / 香港）", htmlLang: "zh-Hant", region: "台北 / 香港", currency: "NT$" as const },
  { code: "en", label: "English", native: "English", htmlLang: "en", region: "Global", currency: "US$" as const },
  { code: "zh-cn", label: "简体中文", native: "简体中文", htmlLang: "zh-Hans", region: "中国大陆 / 新加坡", currency: "US$" as const },
  { code: "jp", label: "日本語", native: "日本語", htmlLang: "ja", region: "東京", currency: "US$" as const },
  { code: "kr", label: "한국어", native: "한국어", htmlLang: "ko", region: "서울", currency: "US$" as const },
  { code: "th", label: "ภาษาไทย", native: "ภาษาไทย", htmlLang: "th", region: "กรุงเทพฯ", currency: "US$" as const },
  { code: "ms", label: "Bahasa Melayu", native: "Bahasa Melayu", htmlLang: "ms", region: "Kuala Lumpur", currency: "US$" as const },
  { code: "vi", label: "Tiếng Việt", native: "Tiếng Việt", htmlLang: "vi", region: "TP.HCM", currency: "US$" as const },
  { code: "id", label: "Bahasa Indonesia", native: "Bahasa Indonesia", htmlLang: "id", region: "Jakarta", currency: "US$" as const },
  { code: "tl", label: "Filipino", native: "Filipino", htmlLang: "tl", region: "Manila", currency: "US$" as const },
] as const;

export type LocaleCode = (typeof LOCALES)[number]["code"];

export const LOCALE_CODES: LocaleCode[] = LOCALES.map((l) => l.code);

export function isValidLocale(value: string): value is LocaleCode {
  return (LOCALE_CODES as string[]).includes(value);
}

export function resolveLocale(value?: string): LocaleCode {
  if (!value) return "zh-tw";
  const lower = value.toLowerCase();
  if (isValidLocale(lower)) return lower;
  return "zh-tw";
}

export function getLocaleMeta(locale: LocaleCode) {
  return LOCALES.find((l) => l.code === locale) ?? LOCALES[0];
}

export interface SiteDictionary {
  promo: {
    prefix: string;
    code: string;
    copied: string;
    endsIn: string;
  };
  nav: {
    howItWorks: string;
    results: string;
    languages: string;
    stories: string;
    pricing: string;
    learn: string;
    research: string;
    tools: string;
    faq: string;
    login: string;
    freeTrial: string;
    share: string;
    copiedUrl: string;
    dashboard: string;
  };
  hero: {
    poweredBy: string;
    titleBefore: string;
    titleHighlightGoogle: string;
    titleMiddle: string;
    titleHighlightAI: string;
    titleAfter: string;
    subtitle: string;
    subtitleBold: string;
    placeholder: string;
    cta: string;
    badges: [string, string, string];
    ratingText: string;
    autopilotTag: string;
  };
  summary: {
    title: string;
    lead: string;
    cards: Array<{ tag: string; title: string; desc: string }>;
  };
  toolsCallout: {
    title: string;
    desc: string;
    ctaAll: string;
  };
  footer: {
    tagline: string;
    product: string;
    learning: string;
    company: string;
    cities: string;
    operatedBy: string;
  };
  support: {
    title: string;
    subtitle: string;
    topicLabel: string;
    topics: string[];
    emailLabel: string;
    messageLabel: string;
    submit: string;
    sent: string;
  };
}

const ZH_TW_DICT: SiteDictionary = {
  promo: {
    prefix: "聖誕優惠：訂閱首月享 50% 折扣！輸入折扣碼：",
    code: "XMAS50",
    copied: "已複製！",
    endsIn: "後結束",
  },
  nav: {
    howItWorks: "運作方式",
    results: "成效",
    languages: "語言",
    stories: "評價",
    pricing: "價格",
    learn: "學習",
    research: "研究",
    tools: "免費工具",
    faq: "常見問題",
    login: "登入",
    freeTrial: "免費試用",
    share: "分享本頁",
    copiedUrl: "已複製連結",
    dashboard: "控制台",
  },
  hero: {
    poweredBy: "由以下 AI 驅動",
    titleBefore: "即使在休息時，你也能透過 ",
    titleHighlightGoogle: "Google",
    titleMiddle: " 和 ",
    titleHighlightAI: "AI",
    titleAfter: " 吸引更多顧客。",
    subtitle:
      "只需輸入網站網址，SEOExpress.ai 就會為你撰寫文章、爭取 AI 推薦、建立連結，並清楚說明需要修正的項目。",
    subtitleBold: "無需任何技術背景。",
    placeholder: "yourshop.com",
    cta: "免費檢查我的網站",
    badges: ["7 天免費試用", "今天 $0", "2 分鐘完成設定"],
    ratingText: "5.0 / 5 來自 17 位亞洲中小企商家真實評價",
    autopilotTag: "你休息時，系統仍持續運作",
  },
  summary: {
    title: "1 分鐘了解 SEOExpress.ai 是什麼",
    lead: "專為亞洲中小企與電商打造的 Google SEO + AI GEO 全自動行銷助理，不需聘請代理商、不需安裝外掛。",
    cards: [
      {
        tag: "AI 部落格自動撰寫",
        title: "每週產出在地語氣的高轉換文章",
        desc: "以目標客群慣用的繁體中文、廣東話、日文、韓文等 10 種語言撰寫深度文章，並自動配上封面圖與結構化標記，直接發佈到 Shopify、Wix 或 WordPress。",
      },
      {
        tag: "Google 搜尋引擎優化 (SEO)",
        title: "16 項關鍵健檢與一鍵複製清單",
        desc: "全面掃描標題、Meta 描述、行動端體驗、網站速度與內部連結，把艱澀的技術問題翻譯成 5 分鐘就能完成的白話待辦清單。",
      },
      {
        tag: "AI 引擎推薦優化 (GEO)",
        title: "讓 ChatGPT 與 Gemini 主動推薦你的店",
        desc: "持續監測 ChatGPT、Gemini、Perplexity、DeepSeek、Claude 與 Meta AI 的品牌提及率，補齊 llms.txt、FAQ Schema 與權威引用訊號。",
      },
    ],
  },
  toolsCallout: {
    title: "先試用我們的免費 SEO & GEO 診斷工具",
    desc: "不需註冊即可立即檢查 AI 爬蟲權限、產生 JSON-LD 結構化資料或建立 llms.txt。",
    ctaAll: "查看全部免費工具",
  },
  footer: {
    tagline: "你在 Google 與 AI 上的自動駕駛。專為亞洲各地的中小企與品牌打造。",
    product: "產品功能",
    learning: "學習與研究",
    company: "公司資訊",
    cities: "香港 · 台北 · 東京 · 首爾 · 曼谷 · 胡志明市 · 新加坡",
    operatedBy: "SEOExpress.ai Clone · Built with REA (morluto/rea) architecture analysis",
  },
  support: {
    title: "問我們問題",
    subtitle: "有任何設定、方案或網站診斷疑問？我們通常在 4 小時內以你的慣用語言回覆。",
    topicLabel: "問題分類",
    topics: [
      "7 天免費試用與計費問題",
      "Shopify / Wix / WordPress 串接",
      "SEO & GEO 網站分數諮詢",
      "多語言文章品質與語氣",
      "代理商 / 多網站企業方案",
      "免費工具回報或建議",
      "其他問題",
    ],
    emailLabel: "你的聯絡 Email",
    messageLabel: "請描述你的網站網址或問題",
    submit: "送出訊息",
    sent: "已收到你的訊息！我們將盡快回覆至你的信箱。",
  },
};

const EN_DICT: SiteDictionary = {
  promo: {
    prefix: "Holiday Offer: Get 50% off your first month! Use code:",
    code: "XMAS50",
    copied: "Copied!",
    endsIn: "left",
  },
  nav: {
    howItWorks: "How it works",
    results: "Results",
    languages: "Languages",
    stories: "Reviews",
    pricing: "Pricing",
    learn: "Learn",
    research: "Research",
    tools: "Free Tools",
    faq: "FAQ",
    login: "Log in",
    freeTrial: "Free Trial",
    share: "Share page",
    copiedUrl: "Link copied",
    dashboard: "Dashboard",
  },
  hero: {
    poweredBy: "Tracked across 6 AI engines",
    titleBefore: "Get found on ",
    titleHighlightGoogle: "Google",
    titleMiddle: " and ",
    titleHighlightAI: "AI",
    titleAfter: " — even while you sleep.",
    subtitle:
      "Enter your website URL and SEOExpress.ai writes native-language articles, earns AI recommendations, builds authority, and tells you exactly what to fix.",
    subtitleBold: "No technical skills required.",
    placeholder: "yourshop.com",
    cta: "Free Site Check",
    badges: ["7-day free trial", "$0 due today", "2-minute setup"],
    ratingText: "5.0 / 5 from 17 verified Asian SMB store owners",
    autopilotTag: "Running 24/7 while you sleep",
  },
  summary: {
    title: "What is SEOExpress.ai in 1 minute",
    lead: "Your autopilot Google SEO + AI GEO marketing assistant built for Shopify, Wix, WordPress, and Asian SMBs—no agency or plugins required.",
    cards: [
      {
        tag: "AI Blogging on Autopilot",
        title: "Native-idiomatic articles published automatically",
        desc: "Writes conversion-ready articles in 10 Asian & global languages with cover imagery and structured schema, publishing directly to Shopify, Wix, or WordPress.",
      },
      {
        tag: "Google Search (SEO)",
        title: "16-point site audit & copy-paste fixes",
        desc: "Scans titles, meta tags, speed, mobile readiness, and internal links—turning technical jargon into a plain-language 5-minute action list.",
      },
      {
        tag: "AI Recommendations (GEO)",
        title: "Get recommended by ChatGPT & Gemini",
        desc: "Monitors brand share-of-voice across ChatGPT, Gemini, Perplexity, DeepSeek, Claude, and Meta AI while generating llms.txt and FAQ markups.",
      },
    ],
  },
  toolsCallout: {
    title: "Try our free SEO & GEO diagnostic tools",
    desc: "No account needed. Audit AI crawlers in robots.txt, generate JSON-LD schemas, or create your llms.txt in seconds.",
    ctaAll: "Explore all free tools",
  },
  footer: {
    tagline: "Your autopilot on Google & AI. Crafted for small businesses across Asia.",
    product: "Product",
    learning: "Learn & Research",
    company: "Company",
    cities: "Hong Kong · Taipei · Tokyo · Seoul · Bangkok · Ho Chi Minh City · Singapore",
    operatedBy: "SEOExpress.ai Clone · Built with REA (morluto/rea) architecture analysis",
  },
  support: {
    title: "Ask us a question",
    subtitle: "Questions about setup, CMS connections, or your SEO/GEO score? We reply within 4 hours.",
    topicLabel: "Topic",
    topics: [
      "7-day free trial & billing",
      "Shopify / Wix / WordPress integration",
      "SEO & GEO audit score",
      "Multilingual article quality",
      "Agency / multi-site plans",
      "Free tools feedback",
      "Other",
    ],
    emailLabel: "Your email",
    messageLabel: "Your website URL or question",
    submit: "Send message",
    sent: "Message received! Our team will follow up via email shortly.",
  },
};

const ZH_CN_DICT: SiteDictionary = {
  ...ZH_TW_DICT,
  promo: {
    prefix: "圣诞优惠：订阅首月享 50% 折扣！输入折扣码：",
    code: "XMAS50",
    copied: "已复制！",
    endsIn: "后结束",
  },
  nav: {
    howItWorks: "运作方式",
    results: "成效",
    languages: "语言",
    stories: "评价",
    pricing: "价格",
    learn: "学习",
    research: "研究",
    tools: "免费工具",
    faq: "常见问题",
    login: "登录",
    freeTrial: "免费试用",
    share: "分享本页",
    copiedUrl: "已复制链接",
    dashboard: "控制台",
  },
  hero: {
    ...ZH_TW_DICT.hero,
    poweredBy: "由以下 AI 驱动",
    titleBefore: "即使在休息时，你也能通过 ",
    titleHighlightGoogle: "Google",
    titleMiddle: " 和 ",
    titleHighlightAI: "AI",
    titleAfter: " 吸引更多顾客。",
    subtitle:
      "只需输入网站网址，SEOExpress.ai 就会为你撰写文章、争取 AI 推荐、建立链接，并清楚说明需要修正的项目。",
    subtitleBold: "无需任何技术背景。",
    cta: "免费检查我的网站",
    badges: ["7 天免费试用", "今天 $0", "2 分钟完成设置"],
    ratingText: "5.0 / 5 来自 17 位亚洲中小企业商家真实评价",
    autopilotTag: "你休息时，系统仍持续运作",
  },
};

const JP_DICT: SiteDictionary = {
  ...EN_DICT,
  promo: {
    prefix: "ホリデー特典：初月 50% OFF！クーポンコード：",
    code: "XMAS50",
    copied: "コピーしました",
    endsIn: "終了まで",
  },
  nav: {
    howItWorks: "仕組み",
    results: "実績",
    languages: "対応言語",
    stories: "導入事例",
    pricing: "料金",
    learn: "学習",
    research: "調査研究",
    tools: "無料ツール",
    faq: "よくある質問",
    login: "ログイン",
    freeTrial: "無料トライアル",
    share: "共有",
    copiedUrl: "コピー完了",
    dashboard: "ダッシュボード",
  },
  hero: {
    ...EN_DICT.hero,
    poweredBy: "主要 6 つの AI に対応",
    titleBefore: "眠っている間も ",
    titleHighlightGoogle: "Google",
    titleMiddle: " と ",
    titleHighlightAI: "AI",
    titleAfter: " から集客を自動化。",
    subtitle:
      "URL を入力するだけで、SEOExpress.ai が自然な日本語記事の執筆、AI 推薦対策（GEO）、技術診断まで自動で実行します。",
    subtitleBold: "専門知識は一切不要。",
    cta: "無料でサイト診断",
    badges: ["7日間無料トライアル", "本日の請求 $0", "2分で設定完了"],
    ratingText: "5.0 / 5 アジアの中小企業オーナー 17 社の評価",
    autopilotTag: "24時間365日オートパイロット稼働",
  },
};

const KR_DICT: SiteDictionary = {
  ...EN_DICT,
  promo: {
    prefix: "연말 프로모션: 첫 달 50% 할인! 할인 코드:",
    code: "XMAS50",
    copied: "복사됨!",
    endsIn: "남음",
  },
  nav: {
    howItWorks: "작동 방식",
    results: "성과",
    languages: "지원 언어",
    stories: "고객 후기",
    pricing: "요금제",
    learn: "가이드",
    research: "리서치",
    tools: "무료 도구",
    faq: "FAQ",
    login: "로그인",
    freeTrial: "무료 체험",
    share: "공유",
    copiedUrl: "복사 완료",
    dashboard: "대시보드",
  },
  hero: {
    ...EN_DICT.hero,
    poweredBy: "6대 주요 AI 엔진 추적",
    titleBefore: "잠든 사이에도 ",
    titleHighlightGoogle: "Google",
    titleMiddle: "과 ",
    titleHighlightAI: "AI",
    titleAfter: "가 고객을 데려옵니다.",
    subtitle:
      "웹사이트 주소만 입력하면 SEOExpress.ai가 자연스러운 한국어 블로그 작성, AI 추천(GEO) 최적화, 기술 점검까지 자동으로 처리합니다.",
    subtitleBold: "개발 지식 없이도 가능합니다.",
    cta: "무료 사이트 점검",
    badges: ["7일 무료 체험", "오늘 결제 $0", "2분 만에 설정"],
    ratingText: "5.0 / 5 아시아 중소기업 고객 17명 실제 평점",
    autopilotTag: "24시간 자동 마케팅 가동 중",
  },
};

export function getDictionary(locale: LocaleCode): SiteDictionary {
  switch (locale) {
    case "zh-tw":
      return ZH_TW_DICT;
    case "zh-cn":
      return ZH_CN_DICT;
    case "jp":
      return JP_DICT;
    case "kr":
      return KR_DICT;
    default:
      return EN_DICT;
  }
}
