import React from "react";
import Link from "next/link";
import { BarChart3 } from "lucide-react";
import { RESEARCH_STUDIES } from "@/lib/seo-data";
import { resolveLocale } from "@/lib/locales";

export default async function ResearchPage({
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
          <span className="badge badge-violet" style={{ marginBottom: 12 }}>
            <BarChart3 size={13} /> 原創 HTTP 與 AI 基準研究
          </span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
            用真實數據拆解 Google 與 6 大 AI 引擎的推薦邏輯
          </h1>
          <p className="section-lead">定期實測亞洲數百個真實電商網站的爬蟲權限、Schema 完整度與 AI 引用表現。</p>
        </div>

        <div style={{ display: "grid", gap: 24, marginBottom: 40 }}>
          {RESEARCH_STUDIES.map((study) => (
            <div key={study.id} className="card">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 12 }}>
                <span className="badge badge-amber">{study.sampleSize}</span>
                <span className="badge badge-neutral">{study.date}</span>
              </div>
              <h2 style={{ margin: "0 0 10px", fontSize: 22, fontWeight: 800 }}>{study.title}</h2>
              <p style={{ margin: "0 0 20px", fontSize: 15, color: "var(--text-secondary)" }}>{study.keyFinding}</p>
              <div className="grid-3">
                {study.metrics.map((m) => (
                  <div key={m.label} style={{ background: "var(--bg-subtle)", borderRadius: 14, padding: 16 }}>
                    <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>{m.label}</div>
                    <div style={{ fontSize: 26, fontWeight: 800, color: "var(--primary)", marginTop: 4 }}>{m.value}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <Link href={`/${locale}/tools/robots-checker`} className="btn btn-primary btn-lg">
            立即測試你的網站是否封鎖了 AI 爬蟲
          </Link>
        </div>
      </div>
    </section>
  );
}
