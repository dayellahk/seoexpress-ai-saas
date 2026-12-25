import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { getDictionary, LOCALES, type LocaleCode } from "@/lib/locales";

export function SiteFooter({ locale }: { locale: LocaleCode }) {
  const dict = getDictionary(locale);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href={`/${locale}`} aria-label="SEOExpress.ai">
              <BrandLogo />
            </Link>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 14, maxWidth: 320 }}>
              {dict.footer.tagline}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
              {LOCALES.map((loc) => (
                <Link
                  key={loc.code}
                  href={`/${loc.code}`}
                  className={`badge ${loc.code === locale ? "badge-violet" : "badge-neutral"}`}
                  style={{ fontWeight: 600 }}
                >
                  {loc.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>{dict.footer.product}</h4>
            <ul>
              <li><Link href={`/${locale}/how-it-works`}>{dict.nav.howItWorks}</Link></li>
              <li><Link href={`/${locale}/results`}>{dict.nav.results}</Link></li>
              <li><Link href={`/${locale}/integrations`}>平台整合 (Shopify / Wix / WP)</Link></li>
              <li><Link href={`/${locale}/languages`}>{dict.nav.languages}</Link></li>
              <li><Link href={`/${locale}/pricing`}>{dict.nav.pricing}</Link></li>
              <li><Link href={`/${locale}/free-check`}>免費網站檢查</Link></li>
              <li><Link href="/app">SaaS 控制台 (Demo)</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{dict.footer.learning}</h4>
            <ul>
              <li><Link href={`/${locale}/tools`}>免費 SEO & GEO 工具</Link></li>
              <li><Link href={`/${locale}/tools/robots-checker`}>AI 爬蟲 robots.txt 檢查</Link></li>
              <li><Link href={`/${locale}/tools/schema-generator`}>JSON-LD Schema 產生器</Link></li>
              <li><Link href={`/${locale}/tools/llms-txt-generator`}>llms.txt 產生器</Link></li>
              <li><Link href={`/${locale}/tools/internal-link-tools`}>內部連結分析工具</Link></li>
              <li><Link href={`/${locale}/learn`}>{dict.nav.learn}</Link></li>
              <li><Link href={`/${locale}/research`}>{dict.nav.research}</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{dict.footer.company}</h4>
            <ul>
              <li><Link href={`/${locale}/about`}>關於我們</Link></li>
              <li><Link href={`/${locale}/customer-stories`}>客戶評價與案例</Link></li>
              <li><Link href={`/${locale}/changelog`}>更新日誌 (Changelog)</Link></li>
              <li><Link href="/robots.txt">robots.txt</Link></li>
              <li><Link href="/llms.txt">llms.txt</Link></li>
              <li><Link href="/sitemap.xml">sitemap.xml</Link></li>
            </ul>
          </div>
        </div>

        <div
          style={{
            marginTop: 40,
            paddingTop: 22,
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            fontSize: 13,
            color: "var(--text-muted)",
          }}
        >
          <span>{dict.footer.cities}</span>
          <span>{dict.footer.operatedBy}</span>
        </div>
      </div>
    </footer>
  );
}
