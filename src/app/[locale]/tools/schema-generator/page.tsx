import React from "react";
import Link from "next/link";
import { SchemaGeneratorTool } from "@/components/tools/SchemaGeneratorTool";
import { resolveLocale } from "@/lib/locales";

export default async function SchemaGeneratorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);

  return (
    <section className="ambient-hero" style={{ padding: "56px 0 88px" }}>
      <div className="container">
        <div style={{ marginBottom: 28 }}>
          <Link href={`/${locale}/tools`} style={{ fontSize: 13.5, fontWeight: 700, color: "var(--primary)" }}>
            ← 返回全部免費工具
          </Link>
          <h1 className="section-title" style={{ marginTop: 10 }}>
            JSON-LD Schema 結構化資料產生器
          </h1>
          <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: 720 }}>
            100% 瀏覽器端即時產生標準 Schema.org JSON-LD 標記，支援 LocalBusiness（13 子類）、FAQPage、Article 與 Product。
          </p>
        </div>
        <SchemaGeneratorTool />
      </div>
    </section>
  );
}
