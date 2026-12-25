import fs from "node:fs";
import path from "node:path";
import { hashPassword } from "./auth";
import { BLOOM_SAMPLE_REPORT, type SiteAuditReport } from "./audit-engine";
import type { LocaleCode } from "./locales";

export interface UserRecord {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  plan: "explore" | "growth" | "accelerate";
  dailyDigestHour: string;
  dailyDigestEnabled: boolean;
  createdAt: string;
}

export interface SiteRecord {
  id: string;
  userId: string;
  domain: string;
  name: string;
  locale: LocaleCode;
  platform: "shopify" | "wix" | "wordpress" | "shopline" | "custom";
  autopilotMode: "review" | "autopilot";
  completedFixIds: string[];
  latestAudit: SiteAuditReport;
  createdAt: string;
}

export interface ArticleRecord {
  id: string;
  userId: string;
  siteId: string;
  title: string;
  keyword: string;
  locale: LocaleCode;
  status: "draft" | "scheduled" | "published";
  wordCount: number;
  contentMarkdown: string;
  createdAt: string;
}

export interface IntegrationRecord {
  id: string;
  userId: string;
  siteId: string;
  platform: "shopify" | "wix" | "wordpress" | "cafe24" | "shopline" | "webhook";
  storeUrl: string;
  apiKeyMasked: string;
  connected: boolean;
  lastSyncedAt: string;
}

export interface SupportTicket {
  id: string;
  topic: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface DatabaseSchema {
  users: UserRecord[];
  sites: SiteRecord[];
  articles: ArticleRecord[];
  integrations: IntegrationRecord[];
  tickets: SupportTicket[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

function createSeedDb(): DatabaseSchema {
  const demoUserId = "usr_demo_001";
  const demoSiteId = "site_bloom_001";
  return {
    users: [
      {
        id: demoUserId,
        email: "demo@seoexpress.local",
        name: "林小雅 (Demo 商家)",
        passwordHash: hashPassword("demo1234"),
        plan: "growth",
        dailyDigestHour: "08:00",
        dailyDigestEnabled: true,
        createdAt: "2026-12-01T08:00:00.000Z",
      },
    ],
    sites: [
      {
        id: demoSiteId,
        userId: demoUserId,
        domain: "bloomandco.hk",
        name: "Bloom & Co. 花藝旗艦店",
        locale: "zh-tw",
        platform: "shopify",
        autopilotMode: "autopilot",
        completedFixIds: ["seo-https", "seo-mobile"],
        latestAudit: BLOOM_SAMPLE_REPORT,
        createdAt: "2026-12-02T09:00:00.000Z",
      },
    ],
    articles: [
      {
        id: "art_seed_001",
        userId: demoUserId,
        siteId: demoSiteId,
        title: "2026 香港鮮花當日送達指南：下午 3 點前下單不踩雷的 5 個挑選標準",
        keyword: "香港當日送達花店推薦",
        locale: "zh-tw",
        status: "published",
        wordCount: 1420,
        contentMarkdown:
          "## 為什麼挑選當日送達花店要注意冷鏈保水？\n\n香港氣候潮濕悶熱，鮮花從花房出發到收件人手中若缺乏保水棉與冷鏈專車，花瓣極易垂頭。\n\n### 1. 確認每日截單時間與真實配送範圍\nBloom & Co. 每日下午 3:00 前完成下單即可當日送達港九新界指定時段。\n\n### 2. 常見問題 (FAQ)\n- **Q：可以指定準點送達嗎？**\n  A：支援 2 小時精準區間配送，並提供送達現場照片回傳。",
        createdAt: "2026-12-18T08:00:00.000Z",
      },
      {
        id: "art_seed_002",
        userId: demoUserId,
        siteId: demoSiteId,
        title: "開幕花籃怎麼挑才大方？企業送禮賀詞範本與預算建議表",
        keyword: "開幕花籃 推薦 香港",
        locale: "zh-tw",
        status: "scheduled",
        wordCount: 1680,
        contentMarkdown:
          "## 企業開幕送禮 3 大考量\n\n選擇開幕花籃時，應配合對方店面風格挑選色系（例如咖啡廳適合奶油白配尤加利葉，金融商辦適合高雅蘭花盆栽）。\n\n### 預算對照表\n- 標準祝福款：HK$880 – HK$1,280\n- 旗艦雙層款：HK$1,680 – HK$2,480",
        createdAt: "2026-12-22T08:00:00.000Z",
      },
    ],
    integrations: [
      {
        id: "int_seed_001",
        userId: demoUserId,
        siteId: demoSiteId,
        platform: "shopify",
        storeUrl: "https://bloomandco.myshopify.com",
        apiKeyMasked: "shpat_••••••••9f4a",
        connected: true,
        lastSyncedAt: "2026-12-24T00:00:00.000Z",
      },
    ],
    tickets: [],
  };
}

export function readDb(): DatabaseSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const seed = createSeedDb();
    writeDb(seed);
    return seed;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(raw) as DatabaseSchema;
  } catch {
    const seed = createSeedDb();
    writeDb(seed);
    return seed;
  }
}

export function writeDb(data: DatabaseSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmpFile, DB_FILE);
}
