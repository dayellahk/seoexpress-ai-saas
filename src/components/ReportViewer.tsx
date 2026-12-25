"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Lock, XCircle } from "lucide-react";
import type { SiteAuditReport } from "@/lib/audit-engine";

export function ReportViewer({
  report,
  trialMode = false,
}: {
  report: SiteAuditReport;
  trialMode?: boolean;
}) {
  const [selectedChapter, setSelectedChapter] = useState(1);
  const current = report.chapters.find((c) => c.number === selectedChapter) ?? report.chapters[0];

  const statusIcon = (status: "pass" | "warn" | "fail") => {
    if (status === "pass") return <CheckCircle2 size={17} color="var(--emerald)" />;
    if (status === "warn") return <AlertTriangle size={17} color="var(--amber-deep)" />;
    return <XCircle size={17} color="var(--rose)" />;
  };

  return (
    <div>
      {/* KPI Header */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>Google SEO 分數</div>
          <div style={{ fontSize: 34, fontWeight: 800, color: "var(--emerald)" }}>{report.seoScore}/100</div>
          <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>8 項核心技術檢核</div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>AI GEO 分數</div>
          <div style={{ fontSize: 34, fontWeight: 800, color: "var(--primary)" }}>{report.geoScore}/100</div>
          <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>8 項 AI 推薦訊號檢核</div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>已掃描頁面 / 月訪客估算</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            {report.pagesCrawled} 頁 · {report.estimatedMonthlyVisitors.toLocaleString()}
          </div>
          <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>
            {report.liveFetched ? "即時 HTTP 實測資料" : "結構化推估基準"}
          </div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>排名關鍵字 / 反向連結</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            {report.rankingKeywords} 詞 · {report.backlinksCount} 連結
          </div>
          <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{report.domain}</div>
        </div>
      </div>

      {/* 14-Chapter Navigator + Detail Pane */}
      <div style={{ display: "grid", gridTemplateColumns: "minmax(240px, 290px) minmax(0, 1fr)", gap: 24 }}>
        <div className="card" style={{ padding: 14, alignSelf: "start" }}>
          <div style={{ fontSize: 13, fontWeight: 800, padding: "6px 10px 10px", color: "var(--text-muted)" }}>
            14 章節完整報告目錄
          </div>
          <div style={{ display: "grid", gap: 4 }}>
            {report.chapters.map((ch) => (
              <button
                key={ch.number}
                type="button"
                className={`sidebar-nav-btn ${ch.number === selectedChapter ? "active" : ""}`}
                onClick={() => setSelectedChapter(ch.number)}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                  <span style={{ fontSize: 12, fontWeight: 800, opacity: 0.7 }}>{String(ch.number).padStart(2, "0")}</span>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {ch.title}
                  </span>
                </span>
                {ch.tier === "growth" && trialMode && <Lock size={13} />}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
          <div className="card">
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12 }}>
              <span className="badge badge-violet">第 {current.number} 章 / 14</span>
              <span className="badge badge-amber">{current.badge}</span>
            </div>
            <h2 style={{ margin: "0 0 10px", fontSize: 24, fontWeight: 800 }}>{current.title}</h2>
            <p style={{ margin: "0 0 20px", color: "var(--text-secondary)", fontSize: 15 }}>{current.summary}</p>

            <div className="grid-3" style={{ marginBottom: 22 }}>
              {current.highlights.map((hl) => (
                <div key={hl.label} style={{ background: "var(--bg-subtle)", borderRadius: 14, padding: 14 }}>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600 }}>{hl.label}</div>
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 800,
                      marginTop: 4,
                      color:
                        hl.tone === "good"
                          ? "var(--emerald)"
                          : hl.tone === "bad"
                          ? "var(--rose)"
                          : "var(--amber-deep)",
                    }}
                  >
                    {hl.value}
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: 15.5, fontWeight: 800, margin: "0 0 10px" }}>優先行動建議</h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 14.5, color: "var(--text-primary)" }}>
              {current.recommendations.map((rec) => (
                <li key={rec}>{rec}</li>
              ))}
            </ul>
          </div>

          {/* Chapter-specific deep view */}
          {(selectedChapter === 1 || selectedChapter === 2) && (
            <div className="card">
              <h3 style={{ margin: "0 0 14px", fontSize: 18, fontWeight: 800 }}>16 項 Google SEO & AI GEO 明細</h3>
              <div style={{ display: "grid", gap: 10 }}>
                {report.checks.map((chk) => (
                  <div
                    key={chk.id}
                    style={{
                      display: "flex",
                      gap: 12,
                      padding: 14,
                      borderRadius: 14,
                      border: "1px solid var(--border-subtle)",
                      background: "#ffffff",
                    }}
                  >
                    <div style={{ marginTop: 2 }}>{statusIcon(chk.status)}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 4 }}>
                        <span className={`badge ${chk.group === "GEO" ? "badge-violet" : "badge-amber"}`}>
                          {chk.group}
                        </span>
                        <strong style={{ fontSize: 14.5 }}>{chk.title}</strong>
                      </div>
                      <div style={{ fontSize: 13.5, color: "var(--text-secondary)", marginBottom: 4 }}>{chk.detail}</div>
                      {chk.status !== "pass" && (
                        <div style={{ fontSize: 13, color: "var(--primary)", fontWeight: 600 }}>
                          修正方式：{chk.fixAction}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(selectedChapter === 3 || selectedChapter === 13) && (
            <div className="card">
              <h3 style={{ margin: "0 0 14px", fontSize: 18, fontWeight: 800 }}>6 大 AI 引擎品牌推薦率 (Share of Voice)</h3>
              <div className="grid-2">
                {report.aiVisibility.map((eng) => (
                  <div key={eng.engine} style={{ border: "1px solid var(--border-subtle)", borderRadius: 14, padding: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <strong>{eng.engine}</strong>
                      <strong style={{ color: eng.color }}>{eng.mentionRate}%</strong>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${eng.mentionRate}%`, background: eng.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedChapter === 14 && (
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>路徑</th>
                    <th>頁面標題</th>
                    <th>狀態</th>
                    <th>字詞數</th>
                  </tr>
                </thead>
                <tbody>
                  {report.crawledPages.map((p) => (
                    <tr key={p.path}>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>{p.path}</td>
                      <td>{p.title}</td>
                      <td>
                        <span className={`badge ${p.status === 200 ? "badge-emerald" : "badge-rose"}`}>
                          HTTP {p.status}
                        </span>
                      </td>
                      <td>{p.words}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
