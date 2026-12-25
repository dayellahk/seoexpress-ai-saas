import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { resolveLocale } from "@/lib/locales";

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);

  const phases = [
    {
      step: "Step 01 · 1 分鐘",
      title: "輸入網域，執行 16 項 SEO + GEO 深度健檢",
      desc: "系統立即讀取你的首頁、robots.txt、llms.txt、sitemap.xml、結構化資料與行動端體驗，將複雜的技術報表濃縮為 14 章節白話行動清單。",
      bullets: ["8 項 Google 核心技術 SEO 檢查", "8 項 AI 推薦訊號（GEO）檢查", "直接產出可複製貼上的修正範本"],
    },
    {
      step: "Step 02 · 約 60 秒",
      title: "建立專屬關鍵字地圖與 30 天內容日曆",
      desc: "根據你的商品品類與目標地區（台灣 / 香港 / 新加坡 / 東京 / 首爾等），找出低競爭、高轉換的長尾搜尋詞與 AI 常問購買問題。",
      bullets: ["結合 Google 搜尋意圖與 6 大 AI 提問場景", "每篇文章自動綁定主力商品頁內部連結", "支援 10 種語言原生在地語氣"],
    },
    {
      step: "Step 03 · 24/7 自動駕駛",
      title: "自動撰寫、配圖、發佈並每天早上 08:00 彙報",
      desc: "透過 API 金鑰安全連接 Shopify、Wix 或 WordPress，自由切換「發佈前審核」或「全自動排程」，並持續追蹤 Google 排名與 6 大 AI 提及變化。",
      bullets: ["免裝外掛，不影響商店載入速度", "100% 文章與資料永遠保留在你自己的網站", "每日 08:00 收到 30 秒白話進度晨報"],
    },
  ];

  return (
    <section className="ambient-hero" style={{ padding: "64px 0 88px" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span className="badge badge-violet" style={{ marginBottom: 12 }}>運作方式</span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
            2 分鐘完成設定，讓 Google 與 AI 全年無休帶客
          </h1>
          <p className="section-lead">不用開會、不用外包、不用寫程式碼——完整拆解 SEOExpress.ai 的三階段自動駕駛引擎。</p>
        </div>

        <div style={{ display: "grid", gap: 24, marginBottom: 42 }}>
          {phases.map((p) => (
            <div key={p.step} className="card">
              <span className="badge badge-amber" style={{ marginBottom: 12 }}>{p.step}</span>
              <h2 style={{ margin: "0 0 10px", fontSize: 24, fontWeight: 800 }}>{p.title}</h2>
              <p style={{ margin: "0 0 16px", color: "var(--text-secondary)", fontSize: 15.5 }}>{p.desc}</p>
              <div className="grid-3">
                {p.bullets.map((b) => (
                  <div key={b} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600 }}>
                    <CheckCircle2 size={16} color="var(--emerald)" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <Link href={`/${locale}/free-check`} className="btn btn-primary btn-lg">
            立即免費檢查我的網站 <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
