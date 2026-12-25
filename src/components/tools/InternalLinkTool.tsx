"use client";

import React, { useState } from "react";
import { Check, Copy, Link2, Loader2 } from "lucide-react";

interface LinkCandidate {
  sourceUrl: string;
  pageTitle: string;
  suggestedAnchor: string;
  relevanceScore: number;
  htmlSnippet: string;
  reason: string;
}

export function InternalLinkTool() {
  const [keyword, setKeyword] = useState("香港當日送達鮮花");
  const [targetUrl, setTargetUrl] = useState("https://bloomandco.hk/collections/same-day");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [candidates, setCandidates] = useState<LinkCandidate[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/tools/internal-links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword: keyword.trim(), targetUrl: targetUrl.trim() }),
      });
      const data = (await res.json()) as { candidates?: LinkCandidate[]; error?: string };
      if (!res.ok || !data.candidates) throw new Error(data.error || "分析失敗");
      setCandidates(data.candidates);
    } catch (err) {
      setError(err instanceof Error ? err.message : "無法分析");
    } finally {
      setLoading(false);
    }
  };

  const copySnippet = async (html: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(html);
    } catch {
      // ignore
    }
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1600);
  };

  return (
    <div>
      <div className="card" style={{ marginBottom: 24 }}>
        <form onSubmit={handleAnalyze} style={{ display: "grid", gap: 14 }}>
          <div className="grid-2" style={{ gap: 16 }}>
            <div>
              <label className="field-label">目標關鍵字（想提升排名的詞）</label>
              <input
                className="input"
                placeholder="例：香港當日送達鮮花 / 台北精品咖啡豆"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="field-label">目標頁面網址（希望被連結的頁面）</label>
              <input
                className="input"
                placeholder="https://yourshop.com/collections/featured"
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <Loader2 size={16} /> : <Link2 size={16} />}
              <span>{loading ? "探索站內候選頁面中..." : "找出最佳內部連結候選頁"}</span>
            </button>
          </div>
          {error && <p style={{ color: "var(--rose)", margin: 0, fontWeight: 600 }}>{error}</p>}
        </form>
      </div>

      {candidates.length > 0 && (
        <div style={{ display: "grid", gap: 16 }}>
          {candidates.map((c, idx) => (
            <div key={c.sourceUrl} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 8 }}>
                <div>
                  <h3 style={{ margin: "0 0 2px", fontSize: 17, fontWeight: 800 }}>{c.pageTitle}</h3>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--text-muted)" }}>
                    {c.sourceUrl}
                  </div>
                </div>
                <span className="badge badge-emerald">關聯度 {c.relevanceScore}%</span>
              </div>
              <p style={{ margin: "0 0 12px", fontSize: 14, color: "var(--text-secondary)" }}>
                <strong>建議錨點文字：</strong>「{c.suggestedAnchor}」 — {c.reason}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <code
                  style={{
                    flex: 1,
                    background: "var(--bg-subtle)",
                    padding: "10px 14px",
                    borderRadius: 10,
                    fontSize: 12.5,
                    fontFamily: "var(--font-mono)",
                    overflowX: "auto",
                  }}
                >
                  {c.htmlSnippet}
                </code>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => copySnippet(c.htmlSnippet, idx)}
                >
                  {copiedIdx === idx ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedIdx === idx ? "已複製" : "複製 HTML"}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
