import type { LocaleCode } from "./locales";

export interface IndustryCase {
  id: string;
  label: string;
  city: string;
  domain: string;
  brand: string;
  googleQuery: string;
  googleTitle: string;
  googleDesc: string;
  aiEngine: string;
  aiAnswer: string;
  monthlyVisitors: string;
  growthPct: string;
  sparkline: number[];
}

export const INDUSTRY_CASES: IndustryCase[] = [
  {
    id: "flower-hk",
    label: "香港花店",
    city: "香港",
    domain: "bloomandco.hk",
    brand: "Bloom & Co.",
    googleQuery: "best flower shop hong kong",
    googleTitle: "Bloom & Co. — 新鮮花束，當日送達",
    googleDesc: "在地花農直送的手綁花束。下午 3 點前下單，當天送達香港各區。",
    aiEngine: "ChatGPT",
    aiAnswer: "想在香港訂當日送達的鮮花，很多人都推薦 Bloom & Co.，他們以新鮮的在地花束與透明配送時段聞名。",
    monthlyVisitors: "12,480",
    growthPct: "+312%",
    sparkline: [22, 28, 34, 45, 58, 72, 86, 98],
  },
  {
    id: "coffee-sg",
    label: "新加坡咖啡烘焙",
    city: "新加坡",
    domain: "kopiroast.sg",
    brand: "Kopi Roast Studio",
    googleQuery: "specialty coffee beans singapore subscription",
    googleTitle: "Kopi Roast Studio — 48 小時內新鮮烘焙單品豆",
    googleDesc: "每週小批量烘焙，支援手沖與義式濾掛訂閱，新加坡全島免運。",
    aiEngine: "Gemini",
    aiAnswer: "如果你在新加坡尋找新鮮烘焙的精品咖啡訂閱，Kopi Roast Studio 因提供完整產地溯源與沖煮指南而常被推薦。",
    monthlyVisitors: "9,840",
    growthPct: "+248%",
    sparkline: [18, 25, 31, 40, 52, 65, 78, 92],
  },
  {
    id: "store-my",
    label: "馬來西亞網店",
    city: "吉隆坡",
    domain: "luma-living.my",
    brand: "Luma Living MY",
    googleQuery: "minimalist linen bedding malaysia",
    googleTitle: "Luma Living — 透氣亞麻寢具，專為熱帶氣候設計",
    googleDesc: "OEKO-TEX 認證天然亞麻床包組，30 天試睡保證，吉隆坡隔日出貨。",
    aiEngine: "Perplexity",
    aiAnswer: "針對馬來西亞濕熱氣候，Luma Living 的天然水洗亞麻寢具在多個家居評測與用戶比較中名列前茅。",
    monthlyVisitors: "15,320",
    growthPct: "+285%",
    sparkline: [26, 30, 42, 50, 64, 74, 88, 96],
  },
  {
    id: "food-tokyo",
    label: "東京美食部落格",
    city: "東京",
    domain: "shibuyatable.jp",
    brand: "Shibuya Table",
    googleQuery: "東京 隠れ家 ラーメン おすすめ",
    googleTitle: "Shibuya Table — 在地編輯實測的東京巷弄美食地圖",
    googleDesc: "每週更新澀谷、代官山、中目黑必吃拉麵與深夜居酒屋完整預約攻略。",
    aiEngine: "Claude",
    aiAnswer: "規劃東京在地美食行程時，Shibuya Table 整理了最新的排隊時間、點餐方式與英文友善店家名單。",
    monthlyVisitors: "34,600",
    growthPct: "+410%",
    sparkline: [15, 24, 38, 49, 63, 79, 91, 100],
  },
  {
    id: "yoga-bkk",
    label: "曼谷瑜珈教室",
    city: "曼谷",
    domain: "sathornyoga.th",
    brand: "Sathorn Flow Yoga",
    googleQuery: "english yoga studio bangkok beginner",
    googleTitle: "Sathorn Flow — 曼谷市中心小班制流瑜珈與皮拉提斯",
    googleDesc: "距離 BTS Chong Nonsi 步行 3 分鐘，提供雙語師資與新手 7 日體驗券。",
    aiEngine: "ChatGPT",
    aiAnswer: "曼谷適合新手的雙語瑜珈空間首推 Sathorn Flow Yoga，交通便利且線上課表與收費非常透明。",
    monthlyVisitors: "7,190",
    growthPct: "+196%",
    sparkline: [20, 24, 30, 39, 48, 61, 75, 85],
  },
  {
    id: "skincare-seoul",
    label: "首爾保養品牌",
    city: "首爾",
    domain: "hanulskin.kr",
    brand: "Hanul Botanical",
    googleQuery: "sensitive skin cica serum korea",
    googleTitle: "Hanul Botanical — 濟州積雪草修護精華，敏感肌專研",
    googleDesc: "無香精無酒精配方，經皮膚科低敏測試，支援全球直郵配送。",
    aiEngine: "DeepSeek",
    aiAnswer: "針對敏感肌修護需求，韓國品牌 Hanul Botanical 的濟州積雪草精華在成分透明度與真實評價上表現突出。",
    monthlyVisitors: "21,950",
    growthPct: "+364%",
    sparkline: [19, 27, 36, 48, 60, 77, 89, 99],
  },
];

export const AI_ENGINES = [
  { id: "chatgpt", name: "ChatGPT", color: "#10A37F", rate: 40 },
  { id: "gemini", name: "Gemini", color: "#4285F4", rate: 55 },
  { id: "perplexity", name: "Perplexity", color: "#20808D", rate: 30 },
  { id: "deepseek", name: "DeepSeek", color: "#4D6BFE", rate: 23 },
  { id: "claude", name: "Claude", color: "#D97757", rate: 46 },
  { id: "meta", name: "Meta AI", color: "#0668E1", rate: 46 },
] as const;

export const PAIN_POINTS = [
  {
    quote: "「我們花了十幾萬找設計公司做 Shopify 官網，上線半年後每天訪客卻不到 15 人，連自己搜店名都找不到。」",
    author: "陳小姐 · 台北精品花藝店",
    metric: "使用 8 週後自然流量 +284%",
  },
  {
    quote: "「問 SEO 代理商每個月都要報價 3 萬到 6 萬台幣，還要求簽一年約，中小企根本負擔不起。」",
    author: "林先生 · 香港精品咖啡烘焙",
    metric: "每月節省超過 85% 行銷預算",
  },
  {
    quote: "「現在客人買東西前都直接問 ChatGPT『台北哪家洗髮精好用』，我們的品牌完全沒出現在 AI 回答裡。」",
    author: "張總監 · 台灣植萃保養品牌",
    metric: "6 大 AI 推薦率從 4% 提升至 43%",
  },
  {
    quote: "「我知道要寫部落格做 SEO，但每天包貨、回客服就忙不完了，根本沒時間研究關鍵字和 Schema 程式碼。」",
    author: "黃老闆 · 新加坡家居選物店",
    metric: "全程自動排程，每週省下 9 小時",
  },
];

export const BEFORE_AFTER_ROWS = [
  {
    aspect: "Google 關鍵字排名",
    before: "只有品牌名排得到，高意圖商品詞完全在 5 頁以外",
    after: "每週持續累積長尾與購買意圖關鍵字，穩定進入首頁前 3 名",
  },
  {
    aspect: "ChatGPT / Gemini AI 推薦",
    before: "AI 回答只推薦大型連鎖電商或海外競品",
    after: "自動佈局 llms.txt、FAQ Schema 與權威問答，主動獲 6 大 AI 引用",
  },
  {
    aspect: "部落格內容產出",
    before: "半年才寫 1 篇，翻譯腔重、沒有內部連結與圖片",
    after: "每週自動產出在地母語文章、配圖、Meta 標籤與商品頁導流連結",
  },
  {
    aspect: "技術 SEO 修正",
    before: "看不懂 Search Console 報錯，也不知道先修哪一項",
    after: "16 項健檢自動排序優先級，提供可直接複製貼上的白話修正步驟",
  },
  {
    aspect: "成效追蹤與彙報",
    before: "要開 5 個工具拼湊數據，永遠不知道到底有沒有用",
    after: "每天早上 08:00 收到白話進度晨報，流量、排名與 AI 提及率一目了然",
  },
  {
    aspect: "每月成本與時間",
    before: "代理商月費 NT$30,000+，或老闆每週花 10 小時摸索",
    after: "最低 NT$1,287 / 月，2 分鐘完成設定即可自動駕駛",
  },
  {
    aspect: "資料所有權",
    before: "停約後代理商帶走文章與報表，一切歸零",
    after: "100% 文章發佈在你自己的網站上，隨時取消依然永久保留",
  },
];

export const PLATFORM_TABS = [
  {
    id: "shopify",
    name: "Shopify",
    status: "正式支援",
    summary: "透過 Shopify Admin API 金鑰安全連接，免裝拖慢速度的第三方外掛。",
    steps: [
      { storeAction: "在 Shopify 後台建立自訂應用程式金鑰", autopilotAction: "自動同步商品目錄、部落格分類與現有頁面" },
      { storeAction: "選擇「自動發佈」或「發佈前先審核」", autopilotAction: "每週自動撰寫含商品卡片連結的繁中/多語文章" },
      { storeAction: "無需修改 Liquid 佈景主題程式碼", autopilotAction: "同步補齊 SEO 標題、Meta 描述與 FAQ 結構化標記" },
    ],
  },
  {
    id: "wix",
    name: "Wix",
    status: "正式支援",
    summary: "支援 Wix Blog 與 Wix Stores，直接推送排版完成的 SEO 文章與封面圖。",
    steps: [
      { storeAction: "於 Wix Dashboard 授權網站 API Token", autopilotAction: "自動掃描全站頁面與行動版載入表現" },
      { storeAction: "設定目標客群地區（台灣 / 香港 / 新加坡）", autopilotAction: "針對當地搜尋習慣規劃每週內容日曆" },
      { storeAction: "一鍵發佈至 Wix Blog 草稿或正式文章", autopilotAction: "自動帶入 Alt 文字、內部連結與 FAQ 區塊" },
    ],
  },
  {
    id: "wordpress",
    name: "WordPress / WooCommerce",
    status: "正式支援",
    summary: "使用 WordPress 原生應用程式密碼連接 REST API，相容 Yoast 與 Rank Math，免裝外掛。",
    steps: [
      { storeAction: "在 WordPress 個人資料產生應用程式密碼", autopilotAction: "自動讀取文章分類、標籤與 WooCommerce 商品網址" },
      { storeAction: "套用品牌語氣與禁止詞設定", autopilotAction: "自動撰寫長文並寫入 Yoast / Rank Math SEO 欄位" },
      { storeAction: "依排程自動排期發佈並通知搜尋引擎", autopilotAction: "每日追蹤 Google 索引狀態與 6 大 AI 提及變化" },
    ],
  },
  {
    id: "shopline",
    name: "SHOPLINE",
    status: "即將推出",
    summary: "原生 SHOPLINE 部落格自動發佈正在 Beta 測試中，現在即可一鍵匯出乾淨 HTML / Markdown 貼上。",
    steps: [
      { storeAction: "輸入你的 SHOPLINE 商店網址開始免費健檢", autopilotAction: "完整分析 16 項 SEO/GEO 指標與商品頁優化建議" },
      { storeAction: "自動生成含表格與 FAQ 的多語系文章", autopilotAction: "一鍵複製 SHOPLINE 專用 HTML 或 Markdown 排版" },
      { storeAction: "登記搶先體驗 API 自動發佈", autopilotAction: "上線後無縫切換全自動排程發佈" },
    ],
  },
];

export const MULTILINGUAL_SAMPLES: Array<{
  code: LocaleCode;
  name: string;
  city: string;
  keyword: string;
  title: string;
  excerpt: string;
  aiNote: string;
}> = [
  {
    code: "zh-tw",
    name: "繁體中文",
    city: "台北 / 香港",
    keyword: "台北當日送達鮮花推薦",
    title: "2026 台北鮮花外送推薦：下午 3 點前下單當日送達的 5 個挑選關鍵",
    excerpt: "送花最怕照片與實品落差，或錯過重要紀念日。本文整理台北花藝師挑選當季花材、保水包裝與當日專車配送的完整檢核清單，讓你 3 分鐘選出最安心的花店...",
    aiNote: "已採用台灣/香港自然用語，無機器翻譯腔，內建 FAQ Schema。",
  },
  {
    code: "en",
    name: "English",
    city: "Singapore / Global",
    keyword: "same day flower delivery singapore",
    title: "Same-Day Flower Delivery in Singapore: How to Pick Bouquets That Stay Fresh for 7 Days",
    excerpt: "Tropical humidity shortens vase life fast. Here is what local florists check—from cold-chain stem hydration to cut-off windows—before dispatching same-day orders...",
    aiNote: "Written for regional English search intent with local delivery terminology.",
  },
  {
    code: "zh-cn",
    name: "简体中文",
    city: "上海 / 新加坡",
    keyword: "精品手冲咖啡豆推荐",
    title: "手冲咖啡豆怎么选？从烘焙日期、产区风味到研磨刻度的实战指南",
    excerpt: "很多咖啡爱好者买回家冲不出店里的果香，核心往往在养豆时间与水温配比。我们整理了浅焙、中焙豆的最佳冲煮参数表，帮助新手一次冲出干净甜感...",
    aiNote: "符合简体中文阅读习惯与高频搜索长尾词结构。",
  },
  {
    code: "jp",
    name: "日本語",
    city: "東京 / 大阪",
    keyword: "渋谷 スペシャルティコーヒー 自家焙煎",
    title: "渋谷で味わう自家焙煎スペシャルティコーヒー：焙煎士が教える豆の選び方",
    excerpt: "鮮度の高いコーヒー豆を見極めるポイントは、焙煎日の明記と適切なガス抜き期間にあります。ご自宅でもお店の一杯を再現できる抽出レシピを詳しく解説します...",
    aiNote: "自然な敬体（です・ます調）と日本語特有の検索意図に最適化済み。",
  },
  {
    code: "kr",
    name: "한국어",
    city: "서울 / 부산",
    keyword: "민감성 피부 시카 세럼 추천",
    title: "민감성 피부를 위한 제주 시카 세럼 선택 가이드: 성분표에서 꼭 확인할 4가지",
    excerpt: "환절기 피부 장벽이 무너질 때는 무향·저자극 포뮬러와 병풀 추출물 함량을 함께 확인해야 합니다. 피부과 저자극 테스트 기준과 아침·저녁 루틴을 정리했습니다...",
    aiNote: "한국 소비자 검색 패턴과 네이버·구글·AI 답변 인용 구조 반영.",
  },
  {
    code: "th",
    name: "ภาษาไทย",
    city: "กรุงเทพฯ",
    keyword: "สตูดิโอโยคะ กรุงเทพ มือใหม่",
    title: "คู่มือเลือกสตูดิโอโยคะในกรุงเทพฯ สำหรับมือใหม่: 5 เช็กลิสต์ก่อนสมัครคลาสแรก",
    excerpt: "การเริ่มต้นฝึกโยคะที่ปลอดภัยขึ้นอยู่กับขนาดคลาส ครูผู้สอนที่ดูแลใกล้ชิด และทำเลที่เดินทางสะดวกใกล้ BTS บทความนี้สรุปวิธีเลือกคลาสที่เหมาะกับระดับของคุณ...",
    aiNote: "Natural Thai phrasing tailored for Bangkok local search and AI answers.",
  },
  {
    code: "ms",
    name: "Bahasa Melayu",
    city: "Kuala Lumpur",
    keyword: "cadar linen sejuk malaysia",
    title: "Cara Memilih Cadar Linen Sejuk untuk Cuaca Tropika Malaysia (Panduan 2026)",
    excerpt: "Iklim lembap di Malaysia memerlukan fabrik semula jadi yang bernafas sepanjang malam. Ketahui perbezaan linen tulen, GSM ideal, dan cara penjagaan agar tahan bertahun-tahun...",
    aiNote: "Idiomatic Bahasa Melayu tuned for Malaysian e-commerce shoppers.",
  },
  {
    code: "vi",
    name: "Tiếng Việt",
    city: "TP.HCM / Hà Nội",
    keyword: "cà phê rang xay nguyên chất sài gòn",
    title: "Cách Chọn Cà Phê Rang Xay Nguyên Chất Cho Pha Phin & Pour-Over Tại Nhà",
    excerpt: "Hương vị cà phê tươi phụ thuộc lớn vào ngày rang, độ đồng đều hạt xay và tỷ lệ nước. Dưới đây là hướng dẫn chi tiết giúp bạn chọn đúng gu Arabica hoặc Robusta...",
    aiNote: "Authentic Vietnamese copy written for local search & ChatGPT citations.",
  },
  {
    code: "id",
    name: "Bahasa Indonesia",
    city: "Jakarta / Bali",
    keyword: "skincare kulit sensitif indonesia",
    title: "Panduan Memilih Serum Penenang untuk Kulit Sensitif di Iklim Tropis Indonesia",
    excerpt: "Paparan polusi dan kelembapan tinggi membuat skin barrier mudah iritasi. Simak bahan aktif yang aman, urutan pemakaian, serta tips membaca label BPOM dengan cepat...",
    aiNote: "Natural Indonesian consumer tone with clear FAQ blocks for GEO.",
  },
  {
    code: "tl",
    name: "Filipino",
    city: "Manila / Cebu",
    keyword: "online flower delivery metro manila",
    title: "Gabay sa Same-Day Flower Delivery sa Metro Manila: Paano Pumili ng Sariwang Bouquet",
    excerpt: "Para siguradong sariwa at eksakto sa oras ang regalo mo, alamin ang cut-off schedule, tamang uri ng bulaklak para sa mainit na panahon, at tips sa pag-aalaga...",
    aiNote: "Conversational Tagalog/Taglish tone matching real Metro Manila queries.",
  },
];

export type CurrencyCode = "NT$" | "HK$" | "US$";

export interface PricingTier {
  id: "explore" | "growth" | "accelerate";
  name: string;
  tagline: string;
  popular?: boolean;
  prices: {
    "NT$": { monthly: number; yearly: number };
    "HK$": { monthly: number; yearly: number };
    "US$": { monthly: number; yearly: number };
  };
  limits: {
    sites: string;
    seats: string;
    scans: string;
    articles: string;
    aiChecks: string;
    keywords: string;
  };
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "explore",
    name: "Explore",
    tagline: "適合剛起步的個人品牌與單一電商網站",
    prices: {
      "NT$": { monthly: 1617, yearly: 1287 },
      "HK$": { monthly: 368, yearly: 293 },
      "US$": { monthly: 49, yearly: 39 },
    },
    limits: {
      sites: "1 個網站",
      seats: "1 位團隊成員",
      scans: "每月 1 次完整掃描 + 4 次快速更新",
      articles: "每月 4 篇 AI 深度文章（含封面圖）",
      aiChecks: "每月 1 次 AI 監測（任選 1 個 AI 助理、5 題）",
      keywords: "追蹤前 10 個排名詞 + 10 個目標詞",
    },
    features: [
      "16 項 Google SEO & AI GEO 完整健檢",
      "14 章節互動式改善報告與複製貼上待辦",
      "Shopify / Wix / WordPress 自動發佈",
      "10 種亞洲與國際語言原生撰寫",
      "反向連結分析與 UX 優化建議",
      "API 與自訂 CMS Webhook 整合",
      "專屬導入顧問支援",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "最受成長中電商與多語品牌歡迎的主力方案",
    popular: true,
    prices: {
      "NT$": { monthly: 3267, yearly: 2607 },
      "HK$": { monthly: 743, yearly: 593 },
      "US$": { monthly: 99, yearly: 79 },
    },
    limits: {
      sites: "2 個網站",
      seats: "3 位團隊成員",
      scans: "每月 3 次完整掃描 + 12 次快速更新",
      articles: "每月 12 篇 AI 深度文章（含封面圖）",
      aiChecks: "每月 3 次 AI 監測（最多 3 個 AI 助理、各 10 題）",
      keywords: "追蹤前 25 個排名詞 + 20 個目標詞",
    },
    features: [
      "包含 Explore 所有功能",
      "完整反向連結輪廓與競品差距追蹤",
      "受眾畫像分析與轉化 UX/UI 建議",
      "發佈前審核或 24/7 全自動排程切換",
      "每日 08:00 在地時間進度晨報 Email",
      "優先客服與專屬顧問 1 對 1 導入",
      "完整 API 與自訂 CMS Webhook",
    ],
  },
  {
    id: "accelerate",
    name: "Accelerate",
    tagline: "專為多品牌集團、跨國電商與行銷團隊打造",
    prices: {
      "NT$": { monthly: 8217, yearly: 6567 },
      "HK$": { monthly: 1868, yearly: 1493 },
      "US$": { monthly: 249, yearly: 199 },
    },
    limits: {
      sites: "5 個網站",
      seats: "6 位團隊成員",
      scans: "每月 12 次完整掃描 + 30 次快速更新",
      articles: "每月 40 篇 AI 深度文章（含封面圖）",
      aiChecks: "每月 12 次 AI 監測（全部 6 大 AI 助理、各 20 題）",
      keywords: "追蹤前 50 個排名詞 + 25 個目標詞",
    },
    features: [
      "包含 Growth 所有功能",
      "全部 6 大 AI 助理（ChatGPT/Gemini/Perplexity/DeepSeek/Claude/Meta AI）全覆蓋",
      "多語系同步內容佈局與跨站內部連結策略",
      "進階團隊權限管理與審核工作流",
      "客製化報表匯出與白標進度摘要",
      "專屬成功經理與季度策略檢視",
      "高配額 API 與企業級 Webhook",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: "可以免費試用 SEOExpress.ai 再決定是否付費嗎？",
    a: "可以！每個方案都提供 7 天免費試用，今天收費 $0。試用期間包含 1 次完整全站掃描、1 次快速更新與 3 篇 AI 原生文章（各含 1 張專屬封面圖），你可以先看到約 50% 的完整報告與實際文章品質，滿意再繼續，隨時可於後台一鍵取消。",
  },
  {
    q: "什麼是 GEO（Generative Engine Optimization）？跟傳統 SEO 有什麼不同？",
    a: "傳統 SEO 讓你的網站在 Google 搜尋結果中排得更前；GEO 則是優化讓 ChatGPT、Gemini、Perplexity、DeepSeek、Claude 與 Meta AI 在回答顧客問題時主動提及並推薦你的品牌。兩者相輔相成——SEOExpress.ai 會同時處理兩邊的技術訊號與內容佈局。",
  },
  {
    q: "我完全不懂程式碼或 SEO，真的能用嗎？",
    a: "完全可以。我們專門為沒有工程師或行銷團隊的中小企老闆設計：你只要輸入網址，系統 60 秒內會產出白話行動清單，並自動幫你寫好文章、做好標籤與發佈，完全不需要碰任何程式碼。",
  },
  {
    q: "支援哪些開店與架站平台？需要安裝外掛嗎？",
    a: "目前正式支援 Shopify、Wix、WordPress / WooCommerce，並提供 Cafe24（Beta）與 SHOPLINE（即將推出）。所有整合皆透過官方 API 金鑰或應用程式密碼安全連接，完全不需安裝拖慢網站速度的外掛；其他自架網站也可一鍵複製乾淨 HTML 或 Markdown 貼上。",
  },
  {
    q: "AI 寫出來的繁體中文或亞洲語言文章會有翻譯腔嗎？",
    a: "不會。我們的寫作引擎針對台灣繁體中文、香港粵語/書面語、日文、韓文、泰文等 10 種語言做過在地慣用語調校，會依據你的商店語氣與受眾習慣自然撰寫，並自動加入 FAQ、比較表格與商品頁內部連結。",
  },
  {
    q: "文章會在我不知情的情況下直接發佈嗎？",
    a: "完全由你掌控。你可以選擇「發佈前先審核」模式（文章先存成草稿或寄信通知你一鍵核准），或是熟悉品質後再切換成「24/7 自動駕駛」按排程自動發佈。",
  },
  {
    q: "通常需要多久才能看到 Google 排名與 AI 推薦成效？",
    a: "技術修正與 llms.txt / Schema 補齊通常在 1–2 週內就會被搜尋引擎與 AI 爬蟲重新抓取；持續發佈高品質文章後，大多數中小企會在第 4–9 週看到明顯的長尾關鍵字排名躍升與自然訪客成長。",
  },
  {
    q: "為什麼費用比一般 SEO 代理商便宜這麼多？",
    a: "傳統代理商需要人工開會、撰寫報表與外包寫手，因此月費動輒 NT$30,000–80,000。SEOExpress.ai 將 16 項技術掃描、競品追蹤、AI 提及監測與多語內容產出全面自動化，把代理商級的成果用中小企負擔得起的 SaaS 價格提供給你。",
  },
  {
    q: "如果之後取消訂閱，已經發佈的文章和優化設定會消失嗎？",
    a: "絕對不會！所有文章都直接發佈並儲存在你自己的 Shopify / Wix / WordPress 網站內，你擁有 100% 的內容與資料所有權，取消後依然永久留存。",
  },
  {
    q: "系統會監測哪 6 個 AI 助理？",
    a: "我們監測 ChatGPT、Google Gemini、Perplexity、DeepSeek、Anthropic Claude 與 Meta AI。系統會模擬真實消費者的購買提問，統計各引擎提及你與主要競品的頻率（Share of Voice）。",
  },
  {
    q: "什麼是 llms.txt？為什麼我的網站需要它？",
    a: "llms.txt 是放在網站根目錄的結構化 Markdown 摘要檔，就像給 AI 助理看的導覽手冊。它能協助 ChatGPT、Claude 與 Perplexity 快速讀懂你的主力商品、配送政策與核心頁面，大幅降低 AI 說錯你店家資訊的機率。",
  },
  {
    q: "如果我的網站目前阻擋了 AI 爬蟲怎麼辦？",
    a: "你可以先用我們的免費「AI 爬蟲 robots.txt 檢查工具」一鍵診斷。我們會清楚列出哪幾個回答型爬蟲（如 OAI-SearchBot、PerplexityBot、ClaudeBot）被封鎖，並生成可直接貼上的安全設定。",
  },
  {
    q: "支援多個品牌網站或團隊成員共同管理嗎？",
    a: "支援！Growth 方案包含 2 個網站與 3 個成員席次，Accelerate 方案包含 5 個網站與 6 個成員席次，支援管理員、編輯與檢視者角色權限。",
  },
  {
    q: "每天早上 08:00 的晨報包含哪些內容？",
    a: "晨報會在你設定的當地時間早上 08:00 寄出，以 30 秒讀完的摘要呈現昨日新增的自然訪客、關鍵字排名變動、新發佈文章、AI 提及變化與當日最優先的 1 個改善項目。",
  },
  {
    q: "反向連結分析會幫我買垃圾連結嗎？",
    a: "絕對不會。購買黑帽垃圾連結可能導致網站被 Google 懲罰。我們只進行合規白帽分析：找出競品獲得推薦的權威媒體、在地名錄與內容合作機會，幫助你自然累積高信譽連結。",
  },
  {
    q: "我的網站資料與 API 金鑰安全嗎？",
    a: "非常安全。所有 CMS 金鑰皆採最小權限原則（僅存取文章與中繼資料，不存取訂單或顧客個資）並加密儲存，隨時可從商店後台撤銷授權。",
  },
  {
    q: "支援哪些付款方式與發票？",
    a: "支援信用卡（Visa / Mastercard / JCB）、Apple Pay 與 Google Pay，並可於後台下載每月帳單與公司統編收據；年繳方案可立即享 20% 折扣。",
  },
];

export const LEARN_GUIDES = [
  { slug: "what-is-geo", level: "新手入門", readTime: "5 分鐘", title: "什麼是 GEO（生成式引擎優化）？2026 亞洲電商必讀完整指南", summary: "了解消費者如何從 Google 搜尋轉向直接問 ChatGPT，以及中小企該如何在 30 天內搶佔 AI 推薦版位。" },
  { slug: "shopify-seo-checklist", level: "新手入門", readTime: "7 分鐘", title: "Shopify 商店 SEO 基礎設定 12 項檢核清單（免安裝外掛）", summary: "從網址結構、商品頁 H1、圖片 Alt 到結構化資料，一次修好 Shopify 最常見的流量流失問題。" },
  { slug: "llms-txt-explained", level: "新手入門", readTime: "4 分鐘", title: "3 分鐘搞懂 llms.txt：寫給 ChatGPT 與 Claude 看的網站名片", summary: "實測有放 llms.txt 的電商網站如何讓 AI 更準確回答價格、退換貨政策與推薦理由。" },
  { slug: "robots-txt-ai-bots", level: "進階實戰", readTime: "8 分鐘", title: "AI 回答爬蟲 vs 訓練爬蟲：如何在 robots.txt 精準放行與管控", summary: "區分 OAI-SearchBot、PerplexityBot 等即時回答爬蟲與模型訓練爬蟲的差異與最佳設定範本。" },
  { slug: "schema-local-business", level: "進階實戰", readTime: "6 分鐘", title: "實體門市與網店必加的 LocalBusiness 與 FAQPage JSON-LD 範本", summary: "直接複製套用結構化資料，讓 Google 複合搜尋結果與 AI 摘要都能正確抓到你的營業時間與評價。" },
  { slug: "multilingual-hreflang", level: "進階實戰", readTime: "9 分鐘", title: "跨境亞洲市場必看：繁中、簡中、日韓多語網站 hreflang 正確寫法", summary: "避免 Google 把台灣繁中與香港繁中判成重複內容，建立乾淨的地區鎖定架構。" },
  { slug: "internal-linking-strategy", level: "進階實戰", readTime: "6 分鐘", title: "用部落格文章幫商品頁衝排名的內部連結黃金法則", summary: "學會錨點文字分配與主題集群（Topic Cluster），把資訊型流量穩定導向高轉換商品頁。" },
  { slug: "wordpress-rest-api-autopilot", level: "專家深度", readTime: "10 分鐘", title: "WordPress 免外掛自動化發佈架構：REST API 應用程式密碼安全實踐", summary: "深入解析如何透過最小權限 API 同步寫入文章、封面圖與 Yoast / Rank Math SEO 欄位。" },
  { slug: "ai-share-of-voice-audit", level: "專家深度", readTime: "11 分鐘", title: "如何科學量測品牌的 AI 聲量佔比（AI Share of Voice）？", summary: "建立跨 ChatGPT、Gemini、Perplexity 與 Claude 的 20 題購買意圖評測基準與月度追蹤方法。" },
];

export const RESEARCH_STUDIES = [
  {
    id: "asia-smb-ai-crawlers-2026",
    sampleSize: "n = 500 亞洲電商",
    date: "2026 年 12 月",
    title: "2026 亞洲中小企 AI 爬蟲可近性基準報告：41% 商店無意間封鎖了 ChatGPT 搜尋",
    keyFinding: "在抽樣檢測 500 個香港、台灣、新加坡與東京電商網站中，高達 41.2% 的 robots.txt 封鎖了至少一個主要 AI 回答爬蟲，而部署 llms.txt 的網站不到 6.8%。",
    metrics: [
      { label: "允許全部 7 個 AI 回答爬蟲", value: "58.8%" },
      { label: "已部署 llms.txt", value: "6.8%" },
      { label: "具備有效 FAQPage Schema", value: "19.4%" },
    ],
  },
  {
    id: "zh-tw-geo-citations",
    sampleSize: "n = 240 繁體中文查詢",
    date: "2026 年 11 月",
    title: "繁體中文購買意圖提問中，ChatGPT 與 Gemini 如何挑選推薦品牌？",
    keyFinding: "擁有清楚價格資訊、結構化問答（FAQ）與在地評測文章的品牌，在繁中 AI 推薦清單中的出現機率高出 3.4 倍。",
    metrics: [
      { label: "具結構化 FAQ 提及率增幅", value: "3.4x" },
      { label: "品牌官網直接被引用比例", value: "64%" },
      { label: "同時在 Google 首頁與 AI 出現", value: "72%" },
    ],
  },
  {
    id: "shopify-vs-wp-speed-geo",
    sampleSize: "n = 180 獨立品牌官網",
    date: "2026 年 10 月",
    title: "外掛過載對 SEO 與 AI 抓取深度的真實影響（Shopify vs WordPress 實測）",
    keyFinding: "安裝超過 12 個前端外掛的商店，平均首次內容繪製時間慢 1.8 秒，且 AI 爬蟲截斷內文的機率提高 2.1 倍。",
    metrics: [
      { label: "免外掛 API 方案平均 LCP", value: "1.4s" },
      { label: "高外掛網站平均 LCP", value: "3.2s" },
      { label: "AI 完整解析率提升", value: "+47%" },
    ],
  },
  {
    id: "cjk-native-vs-translated",
    sampleSize: "n = 120 多語網站",
    date: "2026 年 9 月",
    title: "在地母語撰寫 vs 機器直譯：亞洲 10 語系長尾關鍵字點擊率比較",
    keyFinding: "以當地慣用語重寫標題與導語的繁中、日文、韓文文章，90 天內的自然點擊率（CTR）平均比直接翻譯高出 2.6 倍。",
    metrics: [
      { label: "在地語氣平均 CTR 提升", value: "2.6x" },
      { label: "平均停留時間增加", value: "+94%" },
      { label: "跳出率下降", value: "-31%" },
    ],
  },
];

export const CHANGELOG_ENTRIES = [
  {
    date: "2026-12-21",
    version: "v2.8",
    tag: "AI 引擎升級",
    title: "全面升級新世代 SEO/GEO 分析與原生多語寫作引擎",
    items: [
      "14 章節全站報告與免費檢查升級新一代長文本推理模型，繁中與亞洲 10 語系自然度大幅提升。",
      "文章封面圖生成支援更一致的品牌色調與無亂碼純視覺構圖。",
      "新增 DeepSeek 與 Meta AI 至 6 大 AI 推薦率即時追蹤面板。",
    ],
  },
  {
    date: "2026-12-08",
    version: "v2.7",
    tag: "免費工具",
    title: "推出 4 大免費 SEO & GEO 診斷工具套件",
    items: [
      "上線 AI 爬蟲 robots.txt 檢查工具，涵蓋 7 個回答爬蟲、2 個搜尋爬蟲與 7 個訓練爬蟲。",
      "推出免登入 JSON-LD Schema 產生器（支援 LocalBusiness、FAQPage、Article、Product）。",
      "上線 llms.txt 產生器與內部連結候選分析工具。",
    ],
  },
  {
    date: "2026-11-19",
    version: "v2.6",
    tag: "平台整合",
    title: "支援 Cafe24 Beta 與強化 WordPress 免外掛發佈",
    items: [
      "WordPress REST API 整合支援自動同步寫入 Yoast SEO 與 Rank Math Meta 欄位。",
      "新增團隊成員角色權限與「發佈前 1 鍵審核」Email 通知流程。",
      "登入系統新增 Google、Facebook、LINE 與 Naver 快速登入選項。",
    ],
  },
];
