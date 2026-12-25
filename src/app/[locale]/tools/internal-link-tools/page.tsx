import React from "react";
import Link from "next/link";
import { InternalLinkTool } from "@/components/tools/InternalLinkTool";
import { resolveLocale } from "@/lib/locales";

export default async function InternalLinkToolsPage({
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
            內部連結候選分析工具
          </h1>
          <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: 720 }}>
            輸入目標關鍵字與欲衝刺排名的頁面網址，系統自動探索站內頁面並建議自然錨點文字與 HTML 語法。
          </p>
        </div>
        <InternalLinkTool />
      </div>
    </section>
  );
}
