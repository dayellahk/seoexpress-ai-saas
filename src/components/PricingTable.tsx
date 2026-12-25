"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { PRICING_TIERS, type CurrencyCode } from "@/lib/seo-data";
import type { LocaleCode } from "@/lib/locales";

export function PricingTable({
  locale,
  defaultCurrency = "NT$",
}: {
  locale: LocaleCode;
  defaultCurrency?: CurrencyCode;
}) {
  const [yearly, setYearly] = useState(true);
  const [currency, setCurrency] = useState<CurrencyCode>(defaultCurrency);

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          marginBottom: 34,
        }}
      >
        <div className="pill-tabs" role="tablist" aria-label="Billing interval">
          <button
            type="button"
            className={`pill-tab ${!yearly ? "active" : ""}`}
            onClick={() => setYearly(false)}
          >
            月繳
          </button>
          <button
            type="button"
            className={`pill-tab ${yearly ? "active" : ""}`}
            onClick={() => setYearly(true)}
          >
            年繳 <span className="badge badge-amber" style={{ marginLeft: 4 }}>省 20%</span>
          </button>
        </div>

        <div className="pill-tabs" role="tablist" aria-label="Currency">
          {(["NT$", "HK$", "US$"] as CurrencyCode[]).map((cur) => (
            <button
              key={cur}
              type="button"
              className={`pill-tab ${currency === cur ? "active" : ""}`}
              onClick={() => setCurrency(cur)}
            >
              {cur}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-3">
        {PRICING_TIERS.map((tier) => {
          const price = yearly ? tier.prices[currency].yearly : tier.prices[currency].monthly;
          const monthlyOrig = tier.prices[currency].monthly;

          return (
            <div
              key={tier.id}
              className={tier.popular ? "card-pop" : "card card-hover"}
              style={{ display: "flex", flexDirection: "column", position: "relative" }}
            >
              {tier.popular && (
                <div
                  className="badge badge-violet"
                  style={{ position: "absolute", top: -13, right: 22, border: "1px solid var(--primary)" }}
                >
                  <Sparkles size={13} />
                  <span>最受歡迎</span>
                </div>
              )}

              <h3 style={{ margin: "0 0 6px", fontSize: 22, fontWeight: 800 }}>{tier.name}</h3>
              <p style={{ margin: "0 0 20px", fontSize: 13.5, color: "var(--text-secondary)", minHeight: 42 }}>
                {tier.tagline}
              </p>

              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 6 }}>
                <span style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-0.03em" }}>
                  {currency}
                  {price.toLocaleString()}
                </span>
                <span style={{ fontSize: 14, color: "var(--text-muted)" }}>/ 月</span>
              </div>
              <div style={{ fontSize: 12.5, color: "var(--text-muted)", marginBottom: 20 }}>
                {yearly ? `原價 ${currency}${monthlyOrig.toLocaleString()}/月 · 7 天免費試用，今天 $0` : "按月計費 · 7 天免費試用，今天 $0"}
              </div>

              <Link
                href={`/signup?plan=${tier.id}&locale=${locale}`}
                className={`btn ${tier.popular ? "btn-primary" : "btn-secondary"}`}
                style={{ width: "100%", marginBottom: 22 }}
              >
                開始 7 天免費試用
              </Link>

              <div
                style={{
                  background: "var(--bg-subtle)",
                  borderRadius: 14,
                  padding: 14,
                  marginBottom: 18,
                  display: "grid",
                  gap: 6,
                  fontSize: 13,
                }}
              >
                <div><strong>網站與席次：</strong>{tier.limits.sites} · {tier.limits.seats}</div>
                <div><strong>全站掃描：</strong>{tier.limits.scans}</div>
                <div><strong>AI 文章：</strong>{tier.limits.articles}</div>
                <div><strong>AI 監測：</strong>{tier.limits.aiChecks}</div>
                <div><strong>關鍵字：</strong>{tier.limits.keywords}</div>
              </div>

              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10, fontSize: 13.5 }}>
                {tier.features.map((feat) => (
                  <li key={feat} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <Check size={16} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
