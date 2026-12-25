import React from "react";
import Link from "next/link";
import { LlmsTxtGeneratorTool } from "@/components/tools/LlmsTxtGeneratorTool";
import { resolveLocale } from "@/lib/locales";

export default async function LlmsTxtGeneratorPage({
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
            llms.txt 產生器
          </h1>
          <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: 720 }}>
            快速產出給 ChatGPT、Claude、Perplexity 與 Gemini 閱讀的標準 <code>llms.txt</code> 網站導覽手冊。
          </p>
        </div>
        <LlmsTxtGeneratorTool />
      </div>
    </section>
  );
}
