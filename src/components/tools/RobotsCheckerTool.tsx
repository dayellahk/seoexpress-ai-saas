"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, Copy, Globe, Loader2, ShieldAlert, XCircle } from "lucide-react";
import type { CrawlerEvalResult } from "@/lib/robots-parser";

interface RobotsCheckResponse {
  origin: string;
  hostname: string;
  robotsFound: boolean;
  robotsStatus: number;
  robotsContent: string;
  llmsFound: boolean;
  llmsStatus: number;
  sitemapFound: boolean;
  sitemapUrls: string[];
  results: CrawlerEvalResult[];
  summary: {
    answerAllowed: number;
    answerTotal: number;
    searchAllowed: number;
    searchTotal: number;
    trainingAllowed: number;
    trainingTotal: number;
  };
}

export function RobotsCheckerTool() {
  const [domain, setDomain] = useState("seoexpress.ai");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<RobotsCheckResponse | null>(null);
  const [copiedFix, setCopiedFix] = useState(false);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/tools/robots-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domain.trim() }),
      });
      const json = (await res.json()) as RobotsCheckResponse & { error?: string };
      if (!res.ok) throw new Error(json.error || "檢查失敗");
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "無法完成檢查");
    } finally {
      setLoading(false);
    }
  };

  const recommendedSnippet = `# Recommended AI-Friendly robots.txt
User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: https://${data?.hostname || "yourshop.com"}/sitemap.xml`;

  const copyFix = async () => {
    try {
      await navigator.clipboard.writeText(recommendedSnippet);
    } catch {
      // ignore
    }
    setCopiedFix(true);
    setTimeout(() => setCopiedFix(false), 1800);
  };

  const renderGroup = (title: string, category: "answer" | "search" | "training", desc: string) => {
    if (!data) return null;
    const rows = data.results.filter((r) => r.crawler.category === category);
    return (
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ margin: "0 0 4px", fontSize: 18, fontWeight: 800 }}>{title}</h3>
        <p style={{ margin: "0 0 16px", fontSize: 13.5, color: "var(--text-secondary)" }}>{desc}</p>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>爬蟲 User-Agent</th>
                <th>所屬公司</th>
                <th>用途說明</th>
                <th>判定狀態</th>
                <th>套用規則</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.crawler.id}>
                  <td style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 13 }}>
                    {row.crawler.userAgent}
                  </td>
                  <td>{row.crawler.owner}</td>
                  <td style={{ color: "var(--text-secondary)", fontSize: 13.5 }}>{row.crawler.purpose}</td>
                  <td>
                    {row.allowed ? (
                      <span className="badge badge-emerald">
                        <CheckCircle2 size={13} /> 允許存取
                      </span>
                    ) : (
                      <span className="badge badge-rose">
                        <XCircle size={13} /> 已封鎖
                      </span>
                    )}
                  </td>
                  <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-muted)" }}>
                    {row.matchedAgent}: {row.matchedRule}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="card" style={{ marginBottom: 26 }}>
        <form onSubmit={handleCheck} className="hero-domain-form" style={{ maxWidth: 620 }}>
          <Globe size={18} color="var(--primary)" />
          <input
            type="text"
            className="hero-domain-input"
            placeholder="輸入網站網域，例如 seoexpress.ai 或 yourshop.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            id="robots-domain-input"
          />
          <button type="submit" className="btn btn-primary" disabled={loading} id="robots-check-btn">
            {loading ? <Loader2 size={16} /> : null}
            <span>{loading ? "即時檢查中..." : "檢查 16 個 AI 爬蟲"}</span>
          </button>
        </form>
        {error && <p style={{ color: "var(--rose)", fontWeight: 600, marginTop: 12, marginBottom: 0 }}>{error}</p>}
      </div>

      {data && (
        <div>
          <div className="grid-4" style={{ marginBottom: 22 }}>
            <div className="card" style={{ padding: 18 }}>
              <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>AI 回答爬蟲 (Answer Bots)</div>
              <div style={{ fontSize: 30, fontWeight: 800, color: data.summary.answerAllowed === data.summary.answerTotal ? "var(--emerald)" : "var(--rose)" }}>
                {data.summary.answerAllowed} / {data.summary.answerTotal}
              </div>
              <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>決定 ChatGPT/Perplexity 能否即時引用</div>
            </div>
            <div className="card" style={{ padding: 18 }}>
              <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>robots.txt 狀態</div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>
                {data.robotsFound ? `HTTP ${data.robotsStatus}` : "未找到"}
              </div>
              <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{data.hostname}/robots.txt</div>
            </div>
            <div className="card" style={{ padding: 18 }}>
              <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>llms.txt 狀態</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: data.llmsFound ? "var(--emerald)" : "var(--amber-deep)" }}>
                {data.llmsFound ? "已部署" : "尚未建立"}
              </div>
              <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{data.hostname}/llms.txt</div>
            </div>
            <div className="card" style={{ padding: 18 }}>
              <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>sitemap.xml 狀態</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: data.sitemapFound ? "var(--emerald)" : "var(--amber-deep)" }}>
                {data.sitemapFound ? "已偵測" : "未偵測"}
              </div>
              <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>
                {data.sitemapUrls.length > 0 ? `${data.sitemapUrls.length} 個 Sitemap` : "建議於 robots.txt 宣告"}
              </div>
            </div>
          </div>

          {renderGroup(
            "1. AI 回答型爬蟲 (7 個 — 最關鍵)",
            "answer",
            "這些爬蟲負責即時抓取網頁並提供給 ChatGPT、Perplexity、Claude 與 Gemini 產生推薦名單，建議全面放行。"
          )}
          {renderGroup(
            "2. 搜尋引擎核心爬蟲 (2 個)",
            "search",
            "Googlebot 與 Bingbot 是自然搜尋與 Copilot/ChatGPT 搜尋索引的基礎。"
          )}
          {renderGroup(
            "3. 模型訓練型爬蟲 (7 個)",
            "training",
            "用於模型長期預訓練語料收集，可依品牌資料授權政策自由決定放行或限制。"
          )}

          <div className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <ShieldAlert size={18} color="var(--primary)" />
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>建議套用的 AI 友善 robots.txt 範本</h3>
              </div>
              <button type="button" className="btn btn-secondary btn-sm" onClick={copyFix}>
                {copiedFix ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedFix ? "已複製範本" : "複製範本"}</span>
              </button>
            </div>
            <pre className="code-block">{recommendedSnippet}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
