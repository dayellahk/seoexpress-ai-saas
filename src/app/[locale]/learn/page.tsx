import React from "react";
import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";
import { LEARN_GUIDES } from "@/lib/seo-data";
import { resolveLocale } from "@/lib/locales";

export default async function LearnPage({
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
            <BookOpen size={13} /> SEO & GEO 實戰學院
          </span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
            從新手到進階：白話學懂 Google SEO 與 AI 推薦
          </h1>
          <p className="section-lead">專為亞洲品牌與電商整理的零廢話實戰指南，涵蓋新手入門、進階實戰與專家深度架構。</p>
        </div>

        <div className="grid-3">
          {LEARN_GUIDES.map((g) => (
            <article key={g.slug} className="card card-hover" style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span
                  className={`badge ${
                    g.level === "新手入門"
                      ? "badge-emerald"
                      : g.level === "進階實戰"
                      ? "badge-violet"
                      : "badge-amber"
                  }`}
                >
                  {g.level}
                </span>
                <span style={{ fontSize: 12.5, color: "var(--text-muted)", display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <Clock size={13} /> {g.readTime}
                </span>
              </div>
              <h2 style={{ margin: "0 0 10px", fontSize: 18, fontWeight: 800, lineHeight: 1.4 }}>{g.title}</h2>
              <p style={{ margin: "0 0 18px", fontSize: 14, color: "var(--text-secondary)", flex: 1 }}>{g.summary}</p>
              <Link href={`/${locale}/free-check`} style={{ fontSize: 13.5, fontWeight: 700, color: "var(--primary)" }}>
                立即實測你的網站 →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
