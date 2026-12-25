import React from "react";
import Link from "next/link";
import { MULTILINGUAL_SAMPLES } from "@/lib/seo-data";

export default function LanguagesPage() {
  return (
    <section className="ambient-hero" style={{ padding: "64px 0 88px" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <span className="badge badge-violet" style={{ marginBottom: 12 }}>10 種亞洲與國際語言</span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
            原生在地語氣，而不是生硬的機器翻譯
          </h1>
          <p className="section-lead">
            支援繁體中文、簡體中文、英文、日文、韓文、泰文、馬來文、越南文、印尼文與菲律賓文，自動搭配標準 hreflang 與在地長尾詞。
          </p>
        </div>

        <div className="grid-2">
          {MULTILINGUAL_SAMPLES.map((lang) => (
            <div key={lang.code} className="card card-hover">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span className="badge badge-violet">{lang.name}</span>
                  <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{lang.city}</span>
                </div>
                <Link href={`/${lang.code}`} className="btn btn-ghost btn-sm">
                  切換至 /{lang.code} →
                </Link>
              </div>
              <div style={{ fontSize: 12.5, color: "var(--text-muted)", marginBottom: 6 }}>
                目標關鍵字：<strong>{lang.keyword}</strong>
              </div>
              <h2 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 800 }}>{lang.title}</h2>
              <p style={{ margin: "0 0 12px", fontSize: 14, color: "var(--text-secondary)" }}>{lang.excerpt}</p>
              <span className="badge badge-emerald">{lang.aiNote}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
