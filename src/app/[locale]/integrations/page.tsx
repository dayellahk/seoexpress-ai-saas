import React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function IntegrationsPage() {

  const platforms = [
    { name: "Shopify", status: "正式支援", badge: "badge-emerald", method: "Admin API Token（免裝外掛）", desc: "直接同步商品目錄、發佈部落格文章、更新封面圖與 SEO Meta 欄位。" },
    { name: "Wix", status: "正式支援", badge: "badge-emerald", method: "Wix API / OAuth 授權", desc: "支援 Wix Blog 與 Wix Stores，自動排程推送含結構化標記的在地文章。" },
    { name: "WordPress / WooCommerce", status: "正式支援", badge: "badge-emerald", method: "REST API 應用程式密碼", desc: "免裝外掛，原生相容 Yoast SEO 與 Rank Math，自動帶入商品內鏈。" },
    { name: "Cafe24", status: "Beta 測試", badge: "badge-violet", method: "Cafe24 Open API", desc: "專為韓國與跨境亞洲電商打造，支援韓文、繁中、日文同步發佈。" },
    { name: "SHOPLINE", status: "即將推出", badge: "badge-amber", method: "原生 API 開發中（現支援 HTML/MD 匯出）", desc: "針對台灣與香港 SHOPLINE 商家量身打造，現已可一鍵複製排版貼上。" },
    { name: "Squarespace / Webflow / 自訂網站", status: "通用支援", badge: "badge-neutral", method: "Webhook + 一鍵 HTML / Markdown", desc: "提供標準 JSON Webhook 與乾淨語意 HTML / Markdown，任何網站都能 1 分鐘上稿。" },
  ];

  return (
    <section className="ambient-hero" style={{ padding: "64px 0 88px" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <span className="badge badge-violet" style={{ marginBottom: 12 }}>免外掛安全串接</span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
            你現有的網站，直接就能用
          </h1>
          <p className="section-lead">
            使用官方最小權限金鑰連接 Shopify、Wix 或 WordPress，不改程式碼、不拖慢載入速度。
          </p>
        </div>

        <div className="grid-3" style={{ marginBottom: 42 }}>
          {platforms.map((p) => (
            <div key={p.name} className="card card-hover">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>{p.name}</h2>
                <span className={`badge ${p.badge}`}>{p.status}</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--primary)", marginBottom: 10 }}>
                <CheckCircle2 size={14} style={{ verticalAlign: "-2px", marginRight: 5 }} />
                {p.method}
              </div>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>{p.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <Link href="/app" className="btn btn-primary btn-lg">
            前往控制台測試平台串接
          </Link>
        </div>
      </div>
    </section>
  );
}
