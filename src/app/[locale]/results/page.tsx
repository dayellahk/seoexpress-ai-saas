import React from "react";
import Link from "next/link";
import { ReportViewer } from "@/components/ReportViewer";
import { BLOOM_SAMPLE_REPORT } from "@/lib/audit-engine";
import { resolveLocale } from "@/lib/locales";

export default async function ResultsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);

  return (
    <section className="ambient-hero" style={{ padding: "56px 0 88px" }}>
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 18, marginBottom: 32 }}>
          <div>
            <span className="badge badge-violet" style={{ marginBottom: 10 }}>14 章節完整範例報告</span>
            <h1 className="section-title" style={{ marginBottom: 8 }}>
              真實成效展示：bloomandco.hk（香港花店）
            </h1>
            <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: 680 }}>
              點選左側任一章節，完整預覽 SEOExpress.ai 掃描後產出的 16 項 SEO/GEO 健檢、AI 聲量佔比與優先待辦。
            </p>
          </div>
          <Link href={`/${locale}/free-check`} className="btn btn-primary">
            掃描我的網站產出同款報告
          </Link>
        </div>

        <ReportViewer report={BLOOM_SAMPLE_REPORT} />
      </div>
    </section>
  );
}
