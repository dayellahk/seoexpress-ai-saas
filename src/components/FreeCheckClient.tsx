"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe, Loader2, Sparkles } from "lucide-react";
import type { SiteAuditReport } from "@/lib/audit-engine";
import type { LocaleCode } from "@/lib/locales";
import { ReportViewer } from "./ReportViewer";

export function FreeCheckClient({
  locale,
  initialDomain = "",
}: {
  locale: LocaleCode;
  initialDomain?: string;
}) {
  const [domain, setDomain] = useState(initialDomain || "bloomandco.hk");
  const [loading, setLoading] = useState(Boolean(initialDomain));
  const [error, setError] = useState("");
  const [report, setReport] = useState<SiteAuditReport | null>(null);

  const runScan = async (targetDomain: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: targetDomain }),
      });
      const data = (await res.json()) as { report?: SiteAuditReport; error?: string };
      if (!res.ok || !data.report) {
        throw new Error(data.error || "無法掃描此網址，請確認格式（例如 yourshop.com）。");
      }
      setReport(data.report);
    } catch (err) {
      setError(err instanceof Error ? err.message : "掃描發生錯誤");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!initialDomain) return;
    let active = true;
    fetch("/api/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ domain: initialDomain }),
    })
      .then(async (res) => {
        const data = (await res.json()) as { report?: SiteAuditReport; error?: string };
        if (!active) return;
        if (!res.ok || !data.report) {
          setError(data.error || "無法掃描此網址，請確認格式（例如 yourshop.com）。");
        } else {
          setReport(data.report);
        }
      })
      .catch(() => {
        if (active) setError("掃描發生錯誤");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialDomain]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;
    void runScan(domain.trim());
  };

  return (
    <div>
      <div className="card" style={{ maxWidth: 740, margin: "0 auto 36px", textAlign: "center" }}>
        <span className="badge badge-violet" style={{ marginBottom: 12 }}>
          <Sparkles size={13} /> 即時 16 項 Google SEO & AI GEO 健檢
        </span>
        <h1 className="section-title" style={{ marginBottom: 10 }}>
          免費檢查你的網站
        </h1>
        <p style={{ color: "var(--text-secondary)", margin: "0 0 24px", fontSize: 15.5 }}>
          輸入任何網域，伺服器將即時分析 HTML、robots.txt、llms.txt、sitemap.xml 與 JSON-LD 並產出 14 章節成長報告。
        </p>

        <form onSubmit={handleSubmit} className="hero-domain-form" style={{ margin: "0 auto" }}>
          <Globe size={18} color="var(--primary)" />
          <input
            type="text"
            className="hero-domain-input"
            placeholder="yourshop.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            id="free-check-domain-input"
          />
          <button type="submit" className="btn btn-primary" disabled={loading} id="free-check-submit-btn">
            {loading ? (
              <>
                <Loader2 size={16} />
                <span>掃描中...</span>
              </>
            ) : (
              <>
                <span>開始免費檢查</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {error && (
          <p style={{ color: "var(--rose)", fontWeight: 600, marginTop: 14, marginBottom: 0 }}>{error}</p>
        )}
      </div>

      {report && (
        <div>
          <ReportViewer report={report} trialMode />
          <div className="card-pop" style={{ marginTop: 28, textAlign: "center" }}>
            <h3 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 800 }}>
              想讓系統自動幫 {report.domain} 撰寫多語文章並持續追蹤 6 大 AI？
            </h3>
            <p style={{ margin: "0 0 20px", color: "var(--text-secondary)" }}>
              立即啟用 7 天免費試用（今天 $0），或進入 Demo 控制台體驗完整自動駕駛流程。
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
              <Link href={`/signup?locale=${locale}`} className="btn btn-primary">
                開啟 7 天免費試用
              </Link>
              <Link href="/app" className="btn btn-secondary">
                進入互動控制台 Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
