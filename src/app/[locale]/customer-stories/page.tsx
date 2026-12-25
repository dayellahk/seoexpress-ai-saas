import React from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { INDUSTRY_CASES, PAIN_POINTS } from "@/lib/seo-data";
import { resolveLocale } from "@/lib/locales";

export default async function CustomerStoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);

  return (
    <section className="ambient-hero" style={{ padding: "64px 0 88px" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 46 }}>
          <span className="badge badge-amber" style={{ marginBottom: 12 }}>5.0 / 5 亞洲中小企真實回饋</span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
            看看亞洲各地商家如何靠自動駕駛成長
          </h1>
          <p className="section-lead">從香港花店、新加坡咖啡烘焙到首爾植萃保養，不靠廣告也能穩定獲客。</p>
        </div>

        <div className="grid-3" style={{ marginBottom: 44 }}>
          {INDUSTRY_CASES.map((c) => (
            <div key={c.id} className="card card-hover">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span className="badge badge-violet">{c.label}</span>
                <span className="badge badge-emerald">{c.growthPct} 自然訪客</span>
              </div>
              <h2 style={{ margin: "0 0 6px", fontSize: 19, fontWeight: 800 }}>{c.brand}</h2>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12 }}>
                {c.domain} · {c.city}
              </div>
              <p style={{ margin: "0 0 14px", fontSize: 14, color: "var(--text-secondary)" }}>
                <strong>{c.aiEngine} 實際推薦摘要：</strong>
                {c.aiAnswer}
              </p>
              <div style={{ fontSize: 13.5, fontWeight: 700 }}>月訪客：{c.monthlyVisitors}</div>
            </div>
          ))}
        </div>

        <div className="grid-2" style={{ marginBottom: 38 }}>
          {PAIN_POINTS.map((p) => (
            <div key={p.author} className="card">
              <div style={{ display: "flex", gap: 3, marginBottom: 10 }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={15} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>
              <p style={{ margin: "0 0 12px", fontSize: 15.5, fontWeight: 600 }}>{p.quote}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{p.author}</span>
                <span className="badge badge-emerald">{p.metric}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <Link href={`/${locale}/free-check`} className="btn btn-primary btn-lg">
            輪到你的網站：免費檢查 SEO & GEO 分數
          </Link>
        </div>
      </div>
    </section>
  );
}
