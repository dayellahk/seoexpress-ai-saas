"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Globe,
  Link2,
  Mail,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Wrench,
  X,
} from "lucide-react";
import {
  AI_ENGINES,
  BEFORE_AFTER_ROWS,
  FAQ_ITEMS,
  INDUSTRY_CASES,
  MULTILINGUAL_SAMPLES,
  PAIN_POINTS,
  PLATFORM_TABS,
} from "@/lib/seo-data";
import { getDictionary, getLocaleMeta, type LocaleCode } from "@/lib/locales";
import { PricingTable } from "./PricingTable";

export function LandingSections({ locale }: { locale: LocaleCode }) {
  const dict = getDictionary(locale);
  const localeMeta = getLocaleMeta(locale);
  const router = useRouter();

  const [domainInput, setDomainInput] = useState("");
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [activePlatform, setActivePlatform] = useState(PLATFORM_TABS[0].id);
  const [dashboardExpanded, setDashboardExpanded] = useState(false);
  const [activeLangCode, setActiveLangCode] = useState<LocaleCode>(locale);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [todoDone, setTodoDone] = useState<Record<number, boolean>>({ 0: true, 1: true });

  const activeCase = INDUSTRY_CASES[activeCaseIdx];
  const currentPlatform = PLATFORM_TABS.find((p) => p.id === activePlatform) ?? PLATFORM_TABS[0];
  const activeLangSample =
    MULTILINGUAL_SAMPLES.find((s) => s.code === activeLangCode) ?? MULTILINGUAL_SAMPLES[0];

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = domainInput.trim() || "bloomandco.hk";
    router.push(`/${locale}/free-check?domain=${encodeURIComponent(cleaned)}`);
  };

  const todoList = [
    "在網站根目錄新增 llms.txt，列出主力商品與配送規則",
    "在 robots.txt 放行 OAI-SearchBot 與 PerplexityBot 回答爬蟲",
    "為首頁與 3 個熱銷商品頁套用 FAQPage JSON-LD 結構化標記",
    "補齊首頁 4 張輪播圖的繁體中文 Alt 替代文字",
    "確認每週二早上 08:00 自動發佈 1 篇在地搜尋指南文章",
  ];

  const competitorMatrix = [
    { feature: "Google SEO 16 項白話健檢與修正教學", us: true, a: true, b: true },
    { feature: "6 大 AI 助理（ChatGPT / Gemini / Claude 等）推薦監測", us: true, a: false, b: false },
    { feature: "10 種亞洲語言原生母語文章自動撰寫（含封面圖）", us: true, a: false, b: true },
    { feature: "Shopify / Wix / WordPress 免外掛直接發佈", us: true, a: true, b: false },
    { feature: "自動生成 llms.txt 與 JSON-LD Schema 標記", us: true, a: false, b: false },
    { feature: "每日 08:00 在地時間白話進度晨報", us: true, a: false, b: true },
    { feature: "7 天 $0 免費試用、隨時取消保留 100% 文章所有權", us: true, a: true, b: true },
    { feature: "專為中小企定價（月費低於代理商一次會議）", us: true, a: false, b: false },
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section id="start" className="ambient-hero" style={{ padding: "54px 0 76px" }}>
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="ai-engines-bar">
                <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>{dict.hero.poweredBy}</span>
                {AI_ENGINES.map((engine) => (
                  <span key={engine.id} className="ai-engine-chip">
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: engine.color,
                        display: "inline-block",
                      }}
                    />
                    {engine.name}
                  </span>
                ))}
              </div>

              <h1 className="hero-title">
                {dict.hero.titleBefore}
                <span className="squiggle-wrap">
                  {dict.hero.titleHighlightGoogle}
                  <svg className="squiggle-svg" viewBox="0 0 180 14" fill="none" preserveAspectRatio="none">
                    <path
                      d="M3 10C38 2 76 13 114 6C140 2 162 8 177 5"
                      stroke="#FBBF24"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                {dict.hero.titleMiddle}
                <span className="text-primary">{dict.hero.titleHighlightAI}</span>
                {dict.hero.titleAfter}
              </h1>

              <p style={{ fontSize: 17.5, color: "var(--text-secondary)", margin: "0 0 28px", maxWidth: 560 }}>
                {dict.hero.subtitle}{" "}
                <strong style={{ color: "var(--text-primary)" }}>{dict.hero.subtitleBold}</strong>
              </p>

              <form onSubmit={handleHeroSubmit} className="hero-domain-form" id="hero-audit-form">
                <Globe size={19} color="var(--primary)" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  className="hero-domain-input"
                  placeholder={dict.hero.placeholder}
                  value={domainInput}
                  onChange={(e) => setDomainInput(e.target.value)}
                  aria-label="Website domain"
                  id="hero-domain-input"
                />
                <button type="submit" className="btn btn-primary" id="hero-submit-btn">
                  <span>{dict.hero.cta}</span>
                  <ArrowRight size={16} />
                </button>
              </form>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 16,
                  marginTop: 18,
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: "var(--text-secondary)",
                }}
              >
                {dict.hero.badges.map((b) => (
                  <span key={b} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <Check size={15} color="var(--emerald)" />
                    {b}
                  </span>
                ))}
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  marginTop: 22,
                  padding: "8px 14px",
                  background: "rgba(255,255,255,0.85)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-pill)",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                <span style={{ display: "inline-flex", gap: 2, color: "#F59E0B" }}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </span>
                <span>{dict.hero.ratingText}</span>
              </div>
            </div>

            {/* Interactive 6-Industry Showcase Card */}
            <div style={{ position: "relative" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: "var(--amber)",
                  color: "#18181b",
                  fontWeight: 800,
                  fontSize: 12.5,
                  padding: "6px 14px",
                  borderRadius: "var(--radius-pill)",
                  position: "absolute",
                  top: -14,
                  right: 12,
                  zIndex: 5,
                  transform: "rotate(2deg)",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                <Moon size={13} />
                <span>{dict.hero.autopilotTag}</span>
              </div>

              <div className="card" style={{ padding: 22, background: "rgba(255,255,255,0.96)" }}>
                {/* Google #1 Result */}
                <div
                  style={{
                    background: "#f8f7fc",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: 14,
                    padding: "10px 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 13.5,
                    color: "var(--text-secondary)",
                    marginBottom: 14,
                  }}
                >
                  <Search size={15} color="#4285F4" />
                  <span>{activeCase.googleQuery}</span>
                </div>

                <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 16 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      background: "var(--amber)",
                      color: "#18181b",
                      fontWeight: 800,
                      fontSize: 13,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    #1
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: "var(--emerald)", fontWeight: 700 }}>{activeCase.domain}</div>
                    <div style={{ fontSize: 15.5, fontWeight: 800, color: "#1d4ed8", margin: "2px 0" }}>
                      {activeCase.googleTitle}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{activeCase.googleDesc}</div>
                  </div>
                </div>

                {/* AI Recommendation Card */}
                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid var(--border-strong)",
                    borderRadius: 16,
                    padding: 16,
                    boxShadow: "var(--shadow-soft)",
                    marginBottom: 16,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span className="badge badge-emerald">
                      <Bot size={13} />
                      {activeCase.aiEngine} 推薦
                    </span>
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>即時回答引用</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13.5, color: "var(--text-primary)", lineHeight: 1.6 }}>
                    {activeCase.aiAnswer}
                  </p>
                </div>

                {/* Monthly Visitors Sparkline */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    gap: 16,
                    paddingTop: 10,
                    borderTop: "1px solid var(--border-subtle)",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600 }}>網站自然訪客（本月）</div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                      <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em" }}>
                        {activeCase.monthlyVisitors}
                      </span>
                      <span className="badge badge-emerald">{activeCase.growthPct}</span>
                    </div>
                  </div>
                  <svg width="132" height="44" viewBox="0 0 132 44" aria-hidden="true">
                    <polyline
                      fill="none"
                      stroke="#7C3AED"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={activeCase.sparkline
                        .map((val, idx) => `${idx * 18 + 4},${42 - Math.round((val / 100) * 36)}`)
                        .join(" ")}
                    />
                  </svg>
                </div>
              </div>

              {/* 6-Industry Switcher Pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14, justifyContent: "center" }}>
                {INDUSTRY_CASES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`pill-tab ${idx === activeCaseIdx ? "active" : ""}`}
                    style={{
                      border: "1px solid var(--border-subtle)",
                      background: idx === activeCaseIdx ? "var(--primary)" : "#ffffff",
                      color: idx === activeCaseIdx ? "#ffffff" : "var(--text-secondary)",
                    }}
                    onClick={() => setActiveCaseIdx(idx)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 1-MINUTE SUMMARY */}
      <section className="section-white" style={{ padding: "72px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <span className="badge badge-violet" style={{ marginBottom: 12 }}>SEOExpress.ai 是什麼</span>
            <h2 className="section-title">{dict.summary.title}</h2>
            <p className="section-lead">{dict.summary.lead}</p>
          </div>

          <div className="grid-3">
            {dict.summary.cards.map((card, i) => (
              <div key={card.title} className="card card-hover">
                <span className={`badge ${i === 0 ? "badge-violet" : i === 1 ? "badge-amber" : "badge-emerald"}`}>
                  {card.tag}
                </span>
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: "14px 0 10px" }}>{card.title}</h3>
                <p style={{ margin: 0, fontSize: 14.5, color: "var(--text-secondary)" }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FREE TOOLS CALLOUT */}
      <section className="section-warm" style={{ padding: "56px 0" }}>
        <div className="container">
          <div className="card" style={{ padding: 32 }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                marginBottom: 24,
              }}
            >
              <div>
                <h2 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 800 }}>{dict.toolsCallout.title}</h2>
                <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: 15 }}>{dict.toolsCallout.desc}</p>
              </div>
              <Link href={`/${locale}/tools`} className="btn btn-secondary btn-sm">
                <Wrench size={15} />
                <span>{dict.toolsCallout.ctaAll}</span>
              </Link>
            </div>

            <div className="grid-4">
              {[
                {
                  href: `/${locale}/tools/robots-checker`,
                  title: "AI 爬蟲 robots.txt 檢查",
                  desc: "即時驗證 16 個 AI 回答/搜尋/訓練爬蟲與 llms.txt 狀態。",
                },
                {
                  href: `/${locale}/tools/schema-generator`,
                  title: "JSON-LD Schema 產生器",
                  desc: "一鍵產出 LocalBusiness、FAQPage、Article 與 Product 標記。",
                },
                {
                  href: `/${locale}/tools/llms-txt-generator`,
                  title: "llms.txt 產生器",
                  desc: "建立寫給 ChatGPT 與 Claude 看的網站標準導覽檔案。",
                },
                {
                  href: `/${locale}/tools/internal-link-tools`,
                  title: "內部連結分析工具",
                  desc: "輸入關鍵字與目標網址，快速找出最佳站內錨點連結頁。",
                },
              ].map((t) => (
                <Link key={t.href} href={t.href} className="card card-hover" style={{ padding: 20 }}>
                  <div style={{ fontWeight: 800, fontSize: 15.5, marginBottom: 6, color: "var(--primary)" }}>
                    {t.title} →
                  </div>
                  <p style={{ margin: 0, fontSize: 13.5, color: "var(--text-secondary)" }}>{t.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PAIN POINTS */}
      <section className="section-white" style={{ padding: "76px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 42 }}>
            <h2 className="section-title">你已建立設計精美的網站。為何仍難以吸引顧客？</h2>
            <p className="section-lead">
              我們與數百位香港、台灣與東南亞電商老闆聊過，幾乎每個人都卡在這 4 個共同痛點。
            </p>
          </div>
          <div className="grid-2">
            {PAIN_POINTS.map((item) => (
              <div key={item.author} className="card card-hover">
                <p style={{ fontSize: 16, fontWeight: 600, margin: "0 0 16px", lineHeight: 1.7 }}>
                  {item.quote}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 10, alignItems: "center" }}>
                  <span style={{ fontSize: 13.5, color: "var(--text-muted)", fontWeight: 600 }}>{item.author}</span>
                  <span className="badge badge-emerald">{item.metric}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SEO vs GEO */}
      <section className="section-warm" style={{ padding: "76px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h2 className="section-title">為何 SEO 與 GEO 同樣重要？</h2>
            <p className="section-lead">顧客現在一半用 Google 搜尋比較，另一半直接問 AI 助理要買哪一家。</p>
          </div>

          <div className="grid-2">
            <div className="card">
              <span className="badge badge-amber">Google Search · SEO</span>
              <h3 style={{ fontSize: 22, fontWeight: 800, margin: "12px 0 10px" }}>讓搜尋購買關鍵字的顧客第一眼看到你</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 14.5, marginBottom: 16 }}>
                當顧客搜尋「香港當日送達鮮花」或「台北低敏洗髮精推薦」，Google 首頁前 3 名吃下超過 60% 的高意圖點擊。
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8, fontSize: 14 }}>
                <li>• 技術速度、行動版體驗、Title / Meta 與 Sitemap 全面達標</li>
                <li>• 持續累積長尾與在地高轉換部落格文章</li>
                <li>• 自然建立站內導流連結與高信譽外部引用</li>
              </ul>
            </div>

            <div className="card-pop">
              <span className="badge badge-violet">AI Assistants · GEO</span>
              <h3 style={{ fontSize: 22, fontWeight: 800, margin: "12px 0 10px" }}>讓 ChatGPT、Gemini 與 Claude 主動點名推薦你</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 14.5, marginBottom: 16 }}>
                AI 不再只丟給你 10 個藍色連結，而是直接給出 2–3 個推薦名單。如果你沒出現在答案裡，就等於把顧客拱手讓人。
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8, fontSize: 14 }}>
                <li>• 放行 OAI-SearchBot、PerplexityBot、ClaudeBot 等 7 大回答爬蟲</li>
                <li>• 部署 llms.txt 與完整 JSON-LD FAQ / Product 結構化資料</li>
                <li>• 每月實測 6 大 AI 引擎的真實品牌提及率與改進方向</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BEFORE VS AFTER */}
      <section className="section-white" style={{ padding: "76px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 38 }}>
            <h2 className="section-title">使用 SEOExpress.ai 前後的比較</h2>
            <p className="section-lead">從零散摸索到 24/7 自動駕駛，7 大關鍵差異一眼看懂。</p>
          </div>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: "22%" }}>比較面向</th>
                  <th style={{ width: "39%" }}>使用前（自己摸索 / 傳統外包）</th>
                  <th style={{ width: "39%", color: "var(--primary)" }}>使用 SEOExpress.ai 後</th>
                </tr>
              </thead>
              <tbody>
                {BEFORE_AFTER_ROWS.map((row) => (
                  <tr key={row.aspect}>
                    <td style={{ fontWeight: 700 }}>{row.aspect}</td>
                    <td style={{ color: "var(--text-secondary)" }}>{row.before}</td>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)", background: "#faf7ff" }}>
                      {row.after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. CORE CAPABILITIES (5 SHOWCASE BLOCKS) */}
      <section className="section-warm" style={{ padding: "76px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <span className="badge badge-violet" style={{ marginBottom: 12 }}>24/7 全自動運作</span>
            <h2 className="section-title">你的專屬全職行銷助理</h2>
            <p className="section-lead">從排名爬升、AI 提及監測、早上 08:00 晨報到一鍵複製待辦清單，全都幫你打理好。</p>
          </div>

          <div className="grid-2" style={{ marginBottom: 24 }}>
            {/* Ranking Timeline Weeks 1-9 */}
            <div className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>第 1–9 週 Google 排名成長軌跡</h3>
                <span className="badge badge-emerald">
                  <TrendingUp size={13} /> 穩定上升
                </span>
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {[
                  { week: "第 1 週", label: "完成 16 項健檢、llms.txt 與首波技術修正", pct: 22 },
                  { week: "第 3 週", label: "發佈前 6 篇在地母語長尾指南與內部連結", pct: 46 },
                  { week: "第 6 週", label: "15+ 購買意圖關鍵字進入 Google 前 10 名", pct: 74 },
                  { week: "第 9 週", label: "核心商品詞衝上首頁前 3、自然訪客翻倍", pct: 94 },
                ].map((step) => (
                  <div key={step.week}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                      <strong>{step.week}</strong>
                      <span style={{ color: "var(--text-secondary)" }}>{step.label}</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${step.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 08:00 Morning Digest + Backlink Card */}
            <div style={{ display: "grid", gap: 20 }}>
              <div className="card" style={{ padding: 22 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <Mail size={18} color="var(--primary)" />
                  <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>每日 08:00 在地時間進度晨報</h3>
                  <span className="badge badge-amber">30 秒讀完</span>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--text-secondary)" }}>
                  「早安！昨日自然訪客 +24%，『香港當日送達鮮花』上升至 #2，ChatGPT 推薦率提高 6%。今日建議：核准 1 篇母親節花束新草稿。」
                </p>
              </div>

              <div className="card" style={{ padding: 22 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <Link2 size={18} color="var(--emerald)" />
                  <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>白帽反向連結輪廓追蹤</h3>
                </div>
                <div style={{ display: "flex", gap: 18, flexWrap: "wrap", fontSize: 13.5 }}>
                  <span><strong>42</strong> 引用網域</span>
                  <span><strong>DR 38</strong> 網域權重</span>
                  <span className="badge badge-emerald">+8 個新媒體推薦機會</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive 5-item Copy-Paste To-Do List */}
          <div className="card">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: 19, fontWeight: 800 }}>白話「複製貼上」優先待辦清單（可互動勾選體驗）</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--text-secondary)" }}>
                  不需要工程背景，跟著步驟勾選即可完成全站關鍵優化。
                </p>
              </div>
              <span className="badge badge-violet">
                已完成 {Object.values(todoDone).filter(Boolean).length} / {todoList.length}
              </span>
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              {todoList.map((item, idx) => {
                const checked = Boolean(todoDone[idx]);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTodoDone((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 16px",
                      borderRadius: 12,
                      border: `1px solid ${checked ? "var(--emerald)" : "var(--border-subtle)"}`,
                      background: checked ? "#f0fdf4" : "#ffffff",
                      textAlign: "left",
                      cursor: "pointer",
                      fontSize: 14.5,
                      fontWeight: 600,
                      color: checked ? "#065f46" : "var(--text-primary)",
                      textDecoration: checked ? "line-through" : "none",
                    }}
                  >
                    <CheckCircle2 size={18} color={checked ? "var(--emerald)" : "#a1a1aa"} />
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. 3-STEP SETUP */}
      <section className="section-white" style={{ padding: "76px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 42 }}>
            <h2 className="section-title">設定需要多長時間？只需 2 分鐘</h2>
          </div>
          <div className="grid-3">
            {[
              { step: "01", time: "1 分鐘", title: "輸入你的網站網址", desc: "貼上你的 Shopify、Wix、WordPress 或自架官網網址，免裝任何外掛。" },
              { step: "02", time: "約 60 秒", title: "取得 14 章節成長藍圖", desc: "自動完成 16 項 SEO & GEO 診斷，列出關鍵字機會、技術修正與內容排程。" },
              { step: "03", time: "24/7 自動", title: "開啟自動駕駛持續獲客", desc: "每週自動撰寫並發佈母語文章、監測 6 大 AI 推薦率並於每天早上 08:00 彙報。" },
            ].map((s) => (
              <div key={s.step} className="card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span style={{ fontSize: 30, fontWeight: 800, color: "var(--primary)" }}>{s.step}</span>
                  <span className="badge badge-amber">
                    <Clock size={12} /> {s.time}
                  </span>
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 19, fontWeight: 800 }}>{s.title}</h3>
                <p style={{ margin: 0, fontSize: 14.5, color: "var(--text-secondary)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PLATFORM INTEGRATIONS TABS */}
      <section className="section-warm" style={{ padding: "76px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h2 className="section-title">可以搭配 Shopify、Wix 和 WordPress 使用嗎？</h2>
            <p className="section-lead">直接連接你現有的網站後台，零外掛負擔、零佈景主題改動。</p>
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
            <div className="pill-tabs" role="tablist">
              {PLATFORM_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={tab.id === activePlatform}
                  className={`pill-tab ${tab.id === activePlatform ? "active" : ""}`}
                  onClick={() => setActivePlatform(tab.id)}
                >
                  {tab.name}
                  {tab.status === "即將推出" && (
                    <span className="badge badge-amber" style={{ marginLeft: 6, fontSize: 11 }}>
                      即將推出
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800 }}>{currentPlatform.name}</h3>
                <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: 14.5 }}>{currentPlatform.summary}</p>
              </div>
              <Link href={`/${locale}/integrations`} className="btn btn-secondary btn-sm">
                查看所有平台整合
              </Link>
            </div>
            <div className="grid-3">
              {currentPlatform.steps.map((st, idx) => (
                <div
                  key={st.storeAction}
                  style={{ background: "var(--bg-subtle)", borderRadius: 16, padding: 18 }}
                >
                  <span className="badge badge-violet" style={{ marginBottom: 10 }}>步驟 {idx + 1}</span>
                  <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 8 }}>{st.storeAction}</div>
                  <div style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>→ {st.autopilotAction}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. LIVE SELF-AUDIT DASHBOARD PREVIEW */}
      <section className="section-white" style={{ padding: "76px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 38 }}>
            <span className="badge badge-emerald" style={{ marginBottom: 10 }}>透明實測</span>
            <h2 className="section-title">我們真實的 SEO 與 GEO 分數</h2>
            <p className="section-lead">這就是你登入控制台後看到的畫面——以我們自己的網站即時分數為例。</p>
          </div>

          <div className="card-pop" style={{ padding: 28 }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                paddingBottom: 18,
                marginBottom: 22,
                borderBottom: "1px solid var(--border-subtle)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 13.5, fontWeight: 700 }}>
                  app.seoexpress.ai/app — seoexpress.ai
                </span>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setDashboardExpanded((v) => !v)}
                >
                  {dashboardExpanded ? "收合 AI 細項" : "展開 6 大 AI 細項"}
                  {dashboardExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                <Link href="/app" className="btn btn-primary btn-sm">
                  進入互動控制台 Demo
                </Link>
              </div>
            </div>

            <div className="grid-4" style={{ marginBottom: 22 }}>
              {[
                { label: "Google SEO 分數", value: "90 / 100", badge: "優良", tone: "badge-emerald" },
                { label: "AI GEO 分數", value: "87 / 100", badge: "領先同業", tone: "badge-violet" },
                { label: "已掃描頁面 / 月訪客", value: "50 頁 · 491", badge: "+184%", tone: "badge-emerald" },
                { label: "排名詞 / 反向連結", value: "15 詞 · 12 連結", badge: "自動更新", tone: "badge-amber" },
              ].map((m) => (
                <div key={m.label} style={{ background: "var(--bg-subtle)", borderRadius: 16, padding: 18 }}>
                  <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>{m.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 800, margin: "6px 0 8px" }}>{m.value}</div>
                  <span className={`badge ${m.tone}`}>{m.badge}</span>
                </div>
              ))}
            </div>

            <div className="grid-3">
              {(dashboardExpanded ? AI_ENGINES : AI_ENGINES.slice(0, 3)).map((engine) => (
                <div
                  key={engine.id}
                  style={{
                    border: "1px solid var(--border-subtle)",
                    borderRadius: 14,
                    padding: 16,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: 14.5 }}>{engine.name}</span>
                    <span style={{ fontWeight: 800, color: engine.color }}>{engine.rate}% 提及率</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${engine.rate}%`, background: engine.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. 10-LANGUAGE WRITING SHOWCASE */}
      <section className="section-warm" style={{ padding: "76px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h2 className="section-title">以顧客慣用的語言溝通（支援 10 種亞洲與國際語言）</h2>
            <p className="section-lead">點選下方任一語言，立即預覽系統生成的在地原生 SEO 文章片段。</p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginBottom: 26 }}>
            {MULTILINGUAL_SAMPLES.map((sample) => (
              <button
                key={sample.code}
                type="button"
                className="pill-tab"
                style={{
                  border: "1px solid var(--border-subtle)",
                  background: sample.code === activeLangSample.code ? "var(--primary)" : "#ffffff",
                  color: sample.code === activeLangSample.code ? "#ffffff" : "var(--text-secondary)",
                }}
                onClick={() => setActiveLangCode(sample.code)}
              >
                {sample.name}
              </button>
            ))}
          </div>

          <div className="card" style={{ maxWidth: 820, margin: "0 auto" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", marginBottom: 12 }}>
              <span className="badge badge-violet">{activeLangSample.name}</span>
              <span className="badge badge-neutral">{activeLangSample.city}</span>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
                目標關鍵字：<strong>{activeLangSample.keyword}</strong>
              </span>
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 12px" }}>{activeLangSample.title}</h3>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.75, margin: "0 0 16px" }}>
              {activeLangSample.excerpt}
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                color: "#065f46",
                background: "var(--emerald-soft)",
                padding: "7px 14px",
                borderRadius: 10,
                fontWeight: 600,
              }}
            >
              <Sparkles size={14} />
              <span>{activeLangSample.aiNote}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 12 & 13. COMPETITOR MATRIX & AGENCY COMPARISON */}
      <section className="section-white" style={{ padding: "76px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 38 }}>
            <h2 className="section-title">為什麼亞洲中小企選擇 SEOExpress.ai？</h2>
            <p className="section-lead">與傳統 SEO 工具及代理商逐項比對（8/8 完整覆蓋）。</p>
          </div>

          <div className="data-table-wrap" style={{ marginBottom: 32 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>核心能力</th>
                  <th style={{ color: "var(--primary)" }}>SEOExpress.ai (8/8)</th>
                  <th>傳統 SEO 工具 A (3/8)</th>
                  <th>傳統 AI 寫作工具 B (4/8)</th>
                </tr>
              </thead>
              <tbody>
                {competitorMatrix.map((row) => (
                  <tr key={row.feature}>
                    <td style={{ fontWeight: 600 }}>{row.feature}</td>
                    <td style={{ background: "#faf7ff" }}>
                      <CheckCircle2 size={18} color="var(--emerald)" />
                    </td>
                    <td>
                      {row.a ? <Check size={18} color="var(--text-muted)" /> : <X size={18} color="#d4d4d8" />}
                    </td>
                    <td>
                      {row.b ? <Check size={18} color="var(--text-muted)" /> : <X size={18} color="#d4d4d8" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid-3">
            <div className="card">
              <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 800 }}>聘請 SEO 代理商</h3>
              <div style={{ fontSize: 22, fontWeight: 800, color: "var(--rose)", marginBottom: 10 }}>NT$35,000+ / 月</div>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
                通常需綁約 6–12 個月、溝通開會耗時，且多半只做傳統 Google SEO，不含 6 大 AI 推薦監測。
              </p>
            </div>
            <div className="card">
              <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 800 }}>自己 DIY 研究工具</h3>
              <div style={{ fontSize: 22, fontWeight: 800, color: "var(--amber-deep)", marginBottom: 10 }}>每週 10+ 小時</div>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
                需同時訂閱多個英文專業軟體、自學 Schema 與多語寫作，忙於營運時很容易中斷。
              </p>
            </div>
            <div className="card-pop">
              <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 800 }}>SEOExpress.ai 自動駕駛</h3>
              <div style={{ fontSize: 22, fontWeight: 800, color: "var(--primary)", marginBottom: 10 }}>NT$1,287 / 月起</div>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
                同時涵蓋 Google SEO + 6 大 AI GEO、10 語自動寫作發佈，7 天 $0 免費試用、100% 保留文章所有權。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. PRICING */}
      <section id="pricing" className="section-warm" style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 38 }}>
            <span className="badge badge-amber" style={{ marginBottom: 10 }}>代理商級成果，中小企價錢</span>
            <h2 className="section-title">費用低於與代理商開一次會的成本</h2>
            <p className="section-lead">所有方案皆享 7 天免費試用（今天 $0），可隨時升級或一鍵取消。</p>
          </div>
          <PricingTable locale={locale} defaultCurrency={localeMeta.currency} />
        </div>
      </section>

      {/* 15. FAQ ACCORDION (17 ITEMS) */}
      <section id="faq" className="section-white" style={{ padding: "80px 0" }}>
        <div className="container-narrow">
          <div style={{ textAlign: "center", marginBottom: 38 }}>
            <h2 className="section-title">常見問題與解答</h2>
            <p className="section-lead">關於免費試用、GEO、平台串接與多語言內容的完整說明（共 {FAQ_ITEMS.length} 題）。</p>
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} color="var(--primary)" /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="faq-content">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 16. BOTTOM CTA & NEXT READ */}
      <section className="ambient-hero" style={{ padding: "76px 0" }}>
        <div className="container">
          <div
            className="card-pop"
            style={{ textAlign: "center", padding: "48px 28px", marginBottom: 38 }}
          >
            <span className="badge badge-violet" style={{ marginBottom: 12 }}>
              <ShieldCheck size={14} /> 7 天免費試用 · 今天 $0
            </span>
            <h2 className="section-title">準備好讓 Google 和 AI 幫你自動帶客了嗎？</h2>
            <p className="section-lead" style={{ marginBottom: 26 }}>
              立即免費掃描你的網站，60 秒拿到專屬 16 項 SEO & GEO 診斷報告。
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
              <Link href={`/${locale}/free-check`} className="btn btn-primary btn-lg">
                免費檢查我的網站 <ArrowRight size={17} />
              </Link>
              <Link href={`/${locale}/results`} className="btn btn-secondary btn-lg">
                瀏覽 14 章節範例報告
              </Link>
            </div>
          </div>

          <div className="grid-4">
            {[
              { href: `/${locale}/results`, title: "查看 14 章節範例報告", desc: "完整檢視 bloomandco.hk 的真實 SEO/GEO 報告結構。" },
              { href: `/${locale}/tools`, title: "免費 SEO & GEO 工具", desc: "免註冊直接使用 robots.txt 檢查與 Schema 產生器。" },
              { href: `/${locale}/integrations`, title: "Shopify / Wix / WP 整合", desc: "了解免外掛 API 安全連接與自動排程方式。" },
              { href: "/app", title: "體驗互動 SaaS 控制台", desc: "一鍵登入 Demo 商家帳號，實測文章生成與報告面板。" },
            ].map((card) => (
              <Link key={card.href} href={card.href} className="card card-hover" style={{ padding: 20 }}>
                <div style={{ fontWeight: 800, marginBottom: 6 }}>{card.title} →</div>
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--text-secondary)" }}>{card.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
