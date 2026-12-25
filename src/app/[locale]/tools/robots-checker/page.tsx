import React from "react";
import Link from "next/link";
import { RobotsCheckerTool } from "@/components/tools/RobotsCheckerTool";
import { resolveLocale } from "@/lib/locales";

export default async function RobotsCheckerPage({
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
            AI 爬蟲 robots.txt 檢查工具
          </h1>
          <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: 720 }}>
            即時讀取目標網域的 <code>robots.txt</code>、<code>llms.txt</code> 與 <code>sitemap.xml</code>，逐一解析 16 個 AI 回答、搜尋與訓練爬蟲存取規則。
          </p>
        </div>
        <RobotsCheckerTool />
      </div>
    </section>
  );
}
