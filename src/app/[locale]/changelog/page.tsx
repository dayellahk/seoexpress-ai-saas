import React from "react";
import { CHANGELOG_ENTRIES } from "@/lib/seo-data";

export default function ChangelogPage() {
  return (
    <section className="ambient-hero" style={{ padding: "64px 0 88px" }}>
      <div className="container-narrow">
        <div style={{ textAlign: "center", marginBottom: 42 }}>
          <span className="badge badge-violet" style={{ marginBottom: 12 }}>產品更新日誌</span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>Changelog</h1>
          <p className="section-lead">持續迭代 AI 分析引擎、多語內容品質與免費診斷工具套件。</p>
        </div>

        <div style={{ display: "grid", gap: 22 }}>
          {CHANGELOG_ENTRIES.map((entry) => (
            <div key={entry.version} className="card">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", marginBottom: 10 }}>
                <span className="badge badge-violet">{entry.version}</span>
                <span className="badge badge-amber">{entry.tag}</span>
                <span style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 600 }}>{entry.date}</span>
              </div>
              <h2 style={{ margin: "0 0 12px", fontSize: 21, fontWeight: 800 }}>{entry.title}</h2>
              <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, color: "var(--text-secondary)", fontSize: 14.5 }}>
                {entry.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
