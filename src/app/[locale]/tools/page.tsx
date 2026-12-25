import React from "react";
import Link from "next/link";
import { Bot, Code2, FileText, Link2, Wrench } from "lucide-react";
import { resolveLocale } from "@/lib/locales";

export default async function ToolsHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);

  const tools = [
    {
      href: `/${locale}/tools/robots-checker`,
      icon: Bot,
      badge: "即時伺服器檢測",
      title: "AI 爬蟲 robots.txt 檢查工具",
      desc: "一次驗證你的網站 robots.txt、llms.txt、sitemap.xml 以及 16 個 AI 回答 / 搜尋 / 訓練爬蟲存取權限。",
    },
    {
      href: `/${locale}/tools/schema-generator`,
      icon: Code2,
      badge: "免登入即時生成",
      title: "JSON-LD Schema 結構化資料產生器",
      desc: "快速建立 LocalBusiness（13 種商家子類）、FAQPage、Article 與 Product 的標準 JSON-LD 標籤。",
    },
    {
      href: `/${locale}/tools/llms-txt-generator`,
      icon: FileText,
      badge: "AI 友善必備",
      title: "llms.txt 產生器",
      desc: "建立放在網站根目錄的標準 Markdown llms.txt 導覽檔，讓 ChatGPT 與 Claude 精準理解你的品牌與主力商品。",
    },
    {
      href: `/${locale}/tools/internal-link-tools`,
      icon: Link2,
      badge: "提升頁面權重",
      title: "內部連結候選分析工具",
      desc: "輸入想衝排名的目標關鍵字與頁面網址，快速找出最值得加上站內錨點連結的現有頁面與 HTML 語法。",
    },
  ];

  return (
    <section className="ambient-hero" style={{ padding: "64px 0 88px" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 46 }}>
          <span className="badge badge-violet" style={{ marginBottom: 12 }}>
            <Wrench size={13} /> 免費 SEO & GEO 工具套件
          </span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
            免註冊即可使用的免費 SEO & AI 推薦工具
          </h1>
          <p className="section-lead">
            每款工具各解決一項關鍵問題；若想一次掃描全站 16 項 SEO & GEO 指標並拿到 14 章節報告，歡迎使用免費全站檢查。
          </p>
        </div>

        <div className="grid-2" style={{ marginBottom: 42 }}>
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.href} href={tool.href} className="card card-hover" style={{ display: "block" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: "var(--primary-soft)",
                      color: "var(--primary)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={22} />
                  </span>
                  <span className="badge badge-amber">{tool.badge}</span>
                </div>
                <h2 style={{ margin: "0 0 8px", fontSize: 21, fontWeight: 800 }}>{tool.title}</h2>
                <p style={{ margin: "0 0 14px", fontSize: 14.5, color: "var(--text-secondary)" }}>{tool.desc}</p>
                <span style={{ color: "var(--primary)", fontWeight: 700, fontSize: 14 }}>立即免費使用 →</span>
              </Link>
            );
          })}
        </div>

        <div className="card-pop" style={{ textAlign: "center" }}>
          <h2 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 800 }}>想要完整全站掃描？</h2>
          <p style={{ margin: "0 0 18px", color: "var(--text-secondary)" }}>
            免費全站檢查會一次分析 16 項 Google SEO 與 AI GEO 問題，並給你排序好的白話改善清單。
          </p>
          <Link href={`/${locale}/free-check`} className="btn btn-primary">
            立即執行免費全站檢查
          </Link>
        </div>
      </div>
    </section>
  );
}
