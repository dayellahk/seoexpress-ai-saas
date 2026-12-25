import React from "react";
import Link from "next/link";
import { PricingTable } from "@/components/PricingTable";
import { FAQ_ITEMS } from "@/lib/seo-data";
import { getLocaleMeta, resolveLocale } from "@/lib/locales";

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const meta = getLocaleMeta(locale);

  return (
    <div>
      <section className="ambient-hero" style={{ padding: "64px 0 80px" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 42 }}>
            <span className="badge badge-amber" style={{ marginBottom: 12 }}>代理商級成果，中小企價錢</span>
            <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
              透明方案，7 天免費試用（今天 $0）
            </h1>
            <p className="section-lead">
              試用期間即享 1 次完整全站掃描、1 次快速更新與 3 篇 AI 原生文章。年繳再享 20% 折扣，隨時一鍵取消。
            </p>
          </div>
          <PricingTable locale={locale} defaultCurrency={meta.currency} />
        </div>
      </section>

      <section className="section-white" style={{ padding: "64px 0 84px" }}>
        <div className="container-narrow">
          <h2 className="section-title" style={{ textAlign: "center", marginBottom: 30 }}>計費與試用常見問題</h2>
          <div style={{ display: "grid", gap: 14 }}>
            {FAQ_ITEMS.filter((_, i) => [0, 7, 8, 12, 16].includes(i)).map((item) => (
              <div key={item.q} className="card" style={{ padding: 22 }}>
                <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 800 }}>{item.q}</h3>
                <p style={{ margin: 0, fontSize: 14.5, color: "var(--text-secondary)" }}>{item.a}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Link href={`/${locale}/free-check`} className="btn btn-primary btn-lg">
              先免費檢查我的網站
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
