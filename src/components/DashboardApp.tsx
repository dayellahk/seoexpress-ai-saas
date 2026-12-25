"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bot,
  CheckCircle2,
  FileText,
  Globe,
  Home,
  Loader2,
  LogOut,
  Plug,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ReportViewer } from "./ReportViewer";
import { LOCALES, type LocaleCode } from "@/lib/locales";
import type { ArticleRecord, IntegrationRecord, SiteRecord } from "@/lib/db";

type TabId = "home" | "seo" | "ai" | "content" | "reports" | "integrations" | "settings";

interface WorkspacePayload {
  authenticated: boolean;
  user?: {
    id: string;
    email: string;
    name: string;
    plan: "explore" | "growth" | "accelerate";
    dailyDigestHour: string;
    dailyDigestEnabled: boolean;
  };
  sites?: SiteRecord[];
  articles?: ArticleRecord[];
  integrations?: IntegrationRecord[];
}

export function DashboardApp() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<WorkspacePayload | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [selectedSiteId, setSelectedSiteId] = useState<string>("");
  const [busyMsg, setBusyMsg] = useState("");
  const [toast, setToast] = useState("");

  // Add site form
  const [showAddSite, setShowAddSite] = useState(false);
  const [newDomain, setNewDomain] = useState("");
  const [newSiteName, setNewSiteName] = useState("");
  const [newPlatform, setNewPlatform] = useState<"shopify" | "wix" | "wordpress" | "shopline" | "custom">("shopify");

  // Article generator form
  const [articleKeyword, setArticleKeyword] = useState("");
  const [articleLocale, setArticleLocale] = useState<LocaleCode>("zh-tw");
  const [previewArticle, setPreviewArticle] = useState<ArticleRecord | null>(null);

  // Integration form
  const [intPlatform, setIntPlatform] = useState<"shopify" | "wix" | "wordpress" | "cafe24" | "shopline" | "webhook">("shopify");
  const [intUrl, setIntUrl] = useState("https://myshop.myshopify.com");
  const [intKey, setIntKey] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  const loadWorkspace = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (!res.ok) {
        setData({ authenticated: false });
        return;
      }
      const json = (await res.json()) as WorkspacePayload;
      setData(json);
      if (json.sites && json.sites.length > 0) {
        setSelectedSiteId((prev) => prev || json.sites![0].id);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          setData({ authenticated: false });
          return;
        }
        const json = (await res.json()) as WorkspacePayload;
        if (!active) return;
        setData(json);
        if (json.sites && json.sites.length > 0) {
          setSelectedSiteId((prev) => prev || json.sites![0].id);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDemoLogin = async () => {
    setBusyMsg("正在進入 Demo 工作區...");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demo: true }),
      });
      if (res.ok) {
        await loadWorkspace();
        showToast("已登入 Demo 商家帳號！");
      }
    } finally {
      setBusyMsg("");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/zh-tw");
    router.refresh();
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
        <Loader2 size={20} color="var(--primary)" />
        <span style={{ fontWeight: 700 }}>載入 SEOExpress.ai 控制台...</span>
      </div>
    );
  }

  if (!data?.authenticated || !data.user) {
    return (
      <div className="ambient-hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <div className="card" style={{ maxWidth: 480, width: "100%", textAlign: "center", padding: 36 }}>
          <BrandLogo size="lg" />
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: "18px 0 8px" }}>登入即可使用自動駕駛控制台</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14.5, marginBottom: 24 }}>
            立即一鍵體驗預載完整資料的 Demo 商家工作區（<code>bloomandco.hk</code>），或使用你的帳號登入。
          </p>
          <div style={{ display: "grid", gap: 12 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleDemoLogin}
              disabled={Boolean(busyMsg)}
              id="app-demo-login-btn"
            >
              <Sparkles size={16} />
              <span>{busyMsg || "一鍵進入 Demo 商家控制台"}</span>
            </button>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <Link href="/login" className="btn btn-secondary btn-sm">帳號登入</Link>
              <Link href="/signup" className="btn btn-ghost btn-sm">免費註冊</Link>
              <Link href="/zh-tw" className="btn btn-ghost btn-sm">返回首頁</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const sites = data.sites ?? [];
  const activeSite = sites.find((s) => s.id === selectedSiteId) ?? sites[0];
  const siteArticles = (data.articles ?? []).filter((a) => !activeSite || a.siteId === activeSite.id);
  const siteIntegrations = (data.integrations ?? []).filter((i) => !activeSite || i.siteId === activeSite.id);

  const handleAddSite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDomain.trim()) return;
    setBusyMsg("正在即時掃描新網站（16 項 SEO & GEO 健檢）...");
    try {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: newDomain.trim(), name: newSiteName.trim(), platform: newPlatform }),
      });
      const json = (await res.json()) as { site?: SiteRecord; error?: string };
      if (!res.ok || !json.site) throw new Error(json.error || "新增失敗");
      setShowAddSite(false);
      setNewDomain("");
      setNewSiteName("");
      setSelectedSiteId(json.site.id);
      await loadWorkspace();
      showToast(`已新增並完成 ${json.site.domain} 的 14 章節掃描！`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "新增失敗");
    } finally {
      setBusyMsg("");
    }
  };

  const handleToggleFix = async (fixId: string) => {
    if (!activeSite) return;
    await fetch("/api/sites", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ siteId: activeSite.id, toggleFixId: fixId }),
    });
    await loadWorkspace();
  };

  const handleToggleAutopilot = async () => {
    if (!activeSite) return;
    const nextMode = activeSite.autopilotMode === "autopilot" ? "review" : "autopilot";
    await fetch("/api/sites", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ siteId: activeSite.id, autopilotMode: nextMode }),
    });
    await loadWorkspace();
    showToast(nextMode === "autopilot" ? "已切換為 24/7 全自動發佈模式" : "已切換為發佈前先審核模式");
  };

  const handleRescan = async () => {
    if (!activeSite) return;
    setBusyMsg(`正在重新掃描 ${activeSite.domain}...`);
    try {
      await fetch("/api/sites", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ siteId: activeSite.id, rescan: true }),
      });
      await loadWorkspace();
      showToast("已完成最新 16 項 SEO & GEO 即時掃描！");
    } finally {
      setBusyMsg("");
    }
  };

  const handleGenerateArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSite || !articleKeyword.trim()) return;
    setBusyMsg("AI 正在以在地原生語氣撰寫 SEO/GEO 文章...");
    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteId: activeSite.id,
          keyword: articleKeyword.trim(),
          locale: articleLocale,
          publishImmediately: activeSite.autopilotMode === "autopilot",
        }),
      });
      const json = (await res.json()) as { article?: ArticleRecord };
      if (res.ok && json.article) {
        setArticleKeyword("");
        setPreviewArticle(json.article);
        await loadWorkspace();
        showToast("已成功生成多語系 SEO/GEO 文章！");
      }
    } finally {
      setBusyMsg("");
    }
  };

  const handleArticleStatus = async (articleId: string, status: "draft" | "scheduled" | "published") => {
    await fetch("/api/articles", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ articleId, status }),
    });
    await loadWorkspace();
    showToast("已更新文章發佈狀態");
  };

  const handleSaveIntegration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSite || !intUrl.trim() || !intKey.trim()) return;
    setBusyMsg("正在驗證並保存平台金鑰...");
    try {
      const res = await fetch("/api/integrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteId: activeSite.id,
          platform: intPlatform,
          storeUrl: intUrl.trim(),
          apiKey: intKey.trim(),
        }),
      });
      if (res.ok) {
        setIntKey("");
        await loadWorkspace();
        showToast(`已成功連結 ${intPlatform.toUpperCase()}！`);
      }
    } finally {
      setBusyMsg("");
    }
  };

  const handleUpdateSettings = async (patch: {
    plan?: "explore" | "growth" | "accelerate";
    dailyDigestEnabled?: boolean;
    dailyDigestHour?: string;
  }) => {
    await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    await loadWorkspace();
    showToast("工作區設定已儲存");
  };

  const navButtons: Array<{ id: TabId; label: string; icon: React.ComponentType<{ size?: number }> }> = [
    { id: "home", label: "總覽 Home", icon: Home },
    { id: "seo", label: "Google 搜尋 SEO", icon: Search },
    { id: "ai", label: "AI 曝光率 GEO", icon: Bot },
    { id: "content", label: "AI 內容寫作", icon: FileText },
    { id: "reports", label: "14 章節報告", icon: TrendingUp },
    { id: "integrations", label: "平台整合", icon: Plug },
    { id: "settings", label: "設定與晨報", icon: Settings },
  ];

  return (
    <div className="dashboard-shell">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div style={{ padding: "4px 8px 14px", borderBottom: "1px solid var(--border-subtle)", marginBottom: 8 }}>
          <Link href="/zh-tw">
            <BrandLogo size="sm" />
          </Link>
          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 6 }}>
            {data.user.name} · <strong style={{ textTransform: "uppercase", color: "var(--primary)" }}>{data.user.plan}</strong>
          </div>
        </div>

        {/* Site Picker */}
        <div style={{ marginBottom: 10 }}>
          <label style={{ fontSize: 11.5, fontWeight: 700, color: "var(--text-muted)", paddingLeft: 6 }}>
            目前監測網站
          </label>
          <select
            className="select"
            style={{ marginTop: 4, padding: "8px 10px", fontSize: 13 }}
            value={activeSite?.id || ""}
            onChange={(e) => setSelectedSiteId(e.target.value)}
          >
            {sites.map((s) => (
              <option key={s.id} value={s.id}>
                {s.domain}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ width: "100%", marginTop: 8 }}
            onClick={() => setShowAddSite(true)}
            id="dashboard-add-site-btn"
          >
            <Plus size={14} /> 新增網站並掃描
          </button>
        </div>

        {/* Active Navigation */}
        <div style={{ display: "grid", gap: 4 }}>
          {navButtons.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-nav-btn ${activeTab === item.id ? "active" : ""}`}
                onClick={() => setActiveTab(item.id)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
                  <Icon size={16} />
                  <span>{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Upcoming Modules Roadmap */}
        <div style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid var(--border-subtle)" }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--text-muted)", padding: "0 8px 6px" }}>
            即將推出模組
          </div>
          {["Local (Google 商家)", "Social 社群發文", "Ads 廣告建議", "AI PR 媒體公關"].map((mod) => (
            <div
              key={mod}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "7px 10px",
                fontSize: 12.5,
                color: "var(--text-muted)",
              }}
            >
              <span>{mod}</span>
              <span className="badge badge-neutral" style={{ fontSize: 10, padding: "2px 7px" }}>即將推出</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid var(--border-subtle)" }}>
          <button type="button" className="sidebar-nav-btn" onClick={handleLogout}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <LogOut size={15} /> 登出帳號
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {toast && (
          <div
            style={{
              background: "var(--emerald-soft)",
              color: "#065f46",
              padding: "12px 18px",
              borderRadius: 12,
              fontWeight: 700,
              fontSize: 14,
              marginBottom: 18,
            }}
          >
            {toast}
          </div>
        )}

        {busyMsg && (
          <div
            style={{
              background: "var(--primary-soft)",
              color: "var(--primary)",
              padding: "12px 18px",
              borderRadius: 12,
              fontWeight: 700,
              fontSize: 14,
              marginBottom: 18,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Loader2 size={16} />
            <span>{busyMsg}</span>
          </div>
        )}

        {!activeSite ? (
          <div className="card" style={{ textAlign: "center", padding: 48 }}>
            <h2>尚未新增任何網站</h2>
            <p style={{ color: "var(--text-secondary)" }}>新增你的第一個網站即可立即產出 16 項 SEO & GEO 診斷報告。</p>
            <button type="button" className="btn btn-primary" onClick={() => setShowAddSite(true)}>
              <Plus size={16} /> 新增第一個網站
            </button>
          </div>
        ) : (
          <>
            {/* Top Bar */}
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 14, marginBottom: 24 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>{activeSite.name}</h1>
                  <span className="badge badge-violet">{activeSite.domain}</span>
                </div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>
                  平台：{activeSite.platform.toUpperCase()} · 上次掃描：{new Date(activeSite.latestAudit.auditedAt).toLocaleString()}
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleToggleAutopilot}>
                  {activeSite.autopilotMode === "autopilot" ? "自動駕駛：ON（24/7）" : "自動駕駛：審核後發佈"}
                </button>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleRescan} disabled={Boolean(busyMsg)}>
                  <RefreshCw size={14} /> 立即重新掃描
                </button>
              </div>
            </div>

            {/* TAB: HOME */}
            {activeTab === "home" && (
              <div style={{ display: "grid", gap: 24 }}>
                <div className="grid-4">
                  <div className="card" style={{ padding: 20 }}>
                    <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>Google SEO 分數</div>
                    <div style={{ fontSize: 34, fontWeight: 800, color: "var(--emerald)" }}>
                      {activeSite.latestAudit.seoScore}/100
                    </div>
                  </div>
                  <div className="card" style={{ padding: 20 }}>
                    <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>AI GEO 分數</div>
                    <div style={{ fontSize: 34, fontWeight: 800, color: "var(--primary)" }}>
                      {activeSite.latestAudit.geoScore}/100
                    </div>
                  </div>
                  <div className="card" style={{ padding: 20 }}>
                    <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>月自然訪客 / 關鍵字</div>
                    <div style={{ fontSize: 26, fontWeight: 800 }}>
                      {activeSite.latestAudit.estimatedMonthlyVisitors.toLocaleString()} · {activeSite.latestAudit.rankingKeywords} 詞
                    </div>
                  </div>
                  <div className="card" style={{ padding: 20 }}>
                    <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontWeight: 600 }}>已產出 AI 文章</div>
                    <div style={{ fontSize: 34, fontWeight: 800 }}>{siteArticles.length} 篇</div>
                  </div>
                </div>

                {/* Priority Fixes Checklist */}
                <div className="card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>優先修正待辦清單（勾選自動保存）</h2>
                    <span className="badge badge-violet">
                      已完成 {activeSite.completedFixIds.length} / {activeSite.latestAudit.checks.length}
                    </span>
                  </div>
                  <div style={{ display: "grid", gap: 10 }}>
                    {activeSite.latestAudit.checks.slice(0, 8).map((chk) => {
                      const done = activeSite.completedFixIds.includes(chk.id) || chk.status === "pass";
                      return (
                        <button
                          key={chk.id}
                          type="button"
                          onClick={() => void handleToggleFix(chk.id)}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 12,
                            padding: 14,
                            borderRadius: 12,
                            border: `1px solid ${done ? "var(--emerald)" : "var(--border-subtle)"}`,
                            background: done ? "#f0fdf4" : "#ffffff",
                            textAlign: "left",
                            cursor: "pointer",
                          }}
                        >
                          <CheckCircle2 size={18} color={done ? "var(--emerald)" : "#a1a1aa"} style={{ marginTop: 2, flexShrink: 0 }} />
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 14.5 }}>
                              <span className={`badge ${chk.group === "GEO" ? "badge-violet" : "badge-amber"}`} style={{ marginRight: 8 }}>
                                {chk.group}
                              </span>
                              {chk.title}
                            </div>
                            <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>{chk.fixAction}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: SEO */}
            {activeTab === "seo" && (
              <div className="card">
                <h2 style={{ margin: "0 0 16px", fontSize: 20, fontWeight: 800 }}>Google 搜尋引擎技術健檢（8 項核心指標）</h2>
                <div style={{ display: "grid", gap: 12 }}>
                  {activeSite.latestAudit.checks
                    .filter((c) => c.group === "SEO")
                    .map((c) => (
                      <div key={c.id} style={{ padding: 14, borderRadius: 12, border: "1px solid var(--border-subtle)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                          <strong>{c.title}</strong>
                          <span className={`badge ${c.status === "pass" ? "badge-emerald" : c.status === "warn" ? "badge-amber" : "badge-rose"}`}>
                            {c.status === "pass" ? "通過" : c.status === "warn" ? "建議優化" : "需立即修正"}
                          </span>
                        </div>
                        <div style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>{c.detail}</div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* TAB: AI VISIBILITY */}
            {activeTab === "ai" && (
              <div style={{ display: "grid", gap: 20 }}>
                <div className="card">
                  <h2 style={{ margin: "0 0 16px", fontSize: 20, fontWeight: 800 }}>6 大 AI 助理品牌提及率 (GEO Share of Voice)</h2>
                  <div className="grid-3">
                    {activeSite.latestAudit.aiVisibility.map((eng) => (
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
                <div className="card">
                  <h2 style={{ margin: "0 0 14px", fontSize: 18, fontWeight: 800 }}>8 項 AI 推薦訊號檢查</h2>
                  <div style={{ display: "grid", gap: 10 }}>
                    {activeSite.latestAudit.checks
                      .filter((c) => c.group === "GEO")
                      .map((c) => (
                        <div key={c.id} style={{ padding: 14, borderRadius: 12, border: "1px solid var(--border-subtle)" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                            <strong>{c.title}</strong>
                            <span className={`badge ${c.status === "pass" ? "badge-emerald" : "badge-amber"}`}>
                              {c.status === "pass" ? "就緒" : "待強化"}
                            </span>
                          </div>
                          <div style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>{c.detail}</div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: CONTENT AUTOPILOT */}
            {activeTab === "content" && (
              <div style={{ display: "grid", gap: 22 }}>
                <div className="card">
                  <h2 style={{ margin: "0 0 12px", fontSize: 19, fontWeight: 800 }}>AI 多語系 SEO & GEO 文章產生器</h2>
                  <form onSubmit={handleGenerateArticle} style={{ display: "grid", gap: 12 }}>
                    <div className="grid-2" style={{ gap: 12 }}>
                      <div>
                        <label className="field-label">目標關鍵字 / 主題</label>
                        <input
                          className="input"
                          placeholder="例：台北情人節鮮花當日送達推薦"
                          value={articleKeyword}
                          onChange={(e) => setArticleKeyword(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="field-label">撰寫語言（10 語系原生語氣）</label>
                        <select
                          className="select"
                          value={articleLocale}
                          onChange={(e) => setArticleLocale(e.target.value as LocaleCode)}
                        >
                          {LOCALES.map((l) => (
                            <option key={l.code} value={l.code}>
                              {l.label} ({l.region})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <button type="submit" className="btn btn-primary" disabled={Boolean(busyMsg)}>
                        <Sparkles size={15} /> 立即生成文章與 FAQ Schema
                      </button>
                    </div>
                  </form>
                </div>

                {previewArticle && (
                  <div className="card-pop">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <span className="badge badge-violet">最新文章預覽 ({previewArticle.locale})</span>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPreviewArticle(null)}>
                        關閉預覽
                      </button>
                    </div>
                    <h3 style={{ margin: "0 0 10px" }}>{previewArticle.title}</h3>
                    <pre className="code-block" style={{ whiteSpace: "pre-wrap" }}>{previewArticle.contentMarkdown}</pre>
                  </div>
                )}

                <div className="card">
                  <h2 style={{ margin: "0 0 14px", fontSize: 19, fontWeight: 800 }}>內容排程清單 ({siteArticles.length} 篇)</h2>
                  <div style={{ display: "grid", gap: 12 }}>
                    {siteArticles.map((art) => (
                      <div
                        key={art.id}
                        style={{
                          border: "1px solid var(--border-subtle)",
                          borderRadius: 14,
                          padding: 16,
                          display: "flex",
                          flexWrap: "wrap",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 800, fontSize: 15.5, marginBottom: 4 }}>{art.title}</div>
                          <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
                            關鍵字：{art.keyword} · 語言：{art.locale} · 約 {art.wordCount} 字
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span
                            className={`badge ${
                              art.status === "published"
                                ? "badge-emerald"
                                : art.status === "scheduled"
                                ? "badge-amber"
                                : "badge-neutral"
                            }`}
                          >
                            {art.status === "published" ? "已發佈" : art.status === "scheduled" ? "已排程" : "草稿"}
                          </span>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setPreviewArticle(art)}>
                            預覽
                          </button>
                          {art.status !== "published" && (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => void handleArticleStatus(art.id, "published")}
                            >
                              一鍵發佈
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: 14-CHAPTER REPORTS */}
            {activeTab === "reports" && <ReportViewer report={activeSite.latestAudit} />}

            {/* TAB: INTEGRATIONS */}
            {activeTab === "integrations" && (
              <div style={{ display: "grid", gap: 22 }}>
                <div className="card">
                  <h2 style={{ margin: "0 0 12px", fontSize: 19, fontWeight: 800 }}>新增 / 更新免外掛 CMS 串接</h2>
                  <form onSubmit={handleSaveIntegration} style={{ display: "grid", gap: 14 }}>
                    <div className="grid-3" style={{ gap: 12 }}>
                      <div>
                        <label className="field-label">開店 / 架站平台</label>
                        <select
                          className="select"
                          value={intPlatform}
                          onChange={(e) =>
                            setIntPlatform(
                              e.target.value as "shopify" | "wix" | "wordpress" | "cafe24" | "shopline" | "webhook"
                            )
                          }
                        >
                          <option value="shopify">Shopify (Admin API)</option>
                          <option value="wix">Wix (API Token)</option>
                          <option value="wordpress">WordPress / WooCommerce</option>
                          <option value="cafe24">Cafe24 (Beta)</option>
                          <option value="shopline">SHOPLINE</option>
                          <option value="webhook">Custom CMS Webhook</option>
                        </select>
                      </div>
                      <div>
                        <label className="field-label">商店 / Endpoint 網址</label>
                        <input className="input" value={intUrl} onChange={(e) => setIntUrl(e.target.value)} required />
                      </div>
                      <div>
                        <label className="field-label">API 金鑰 / 應用程式密碼</label>
                        <input
                          className="input"
                          type="password"
                          placeholder="shpat_... 或 WP App Password"
                          value={intKey}
                          onChange={(e) => setIntKey(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <button type="submit" className="btn btn-primary" disabled={Boolean(busyMsg)}>
                        <Plug size={15} /> 儲存並驗證連線
                      </button>
                    </div>
                  </form>
                </div>

                <div className="card">
                  <h2 style={{ margin: "0 0 14px", fontSize: 18, fontWeight: 800 }}>已連接平台 ({siteIntegrations.length})</h2>
                  <div style={{ display: "grid", gap: 10 }}>
                    {siteIntegrations.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          padding: 14,
                          borderRadius: 12,
                          border: "1px solid var(--border-subtle)",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: 10,
                        }}
                      >
                        <div>
                          <strong style={{ textTransform: "uppercase" }}>{item.platform}</strong> — {item.storeUrl}
                          <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                            Key: {item.apiKeyMasked}
                          </div>
                        </div>
                        <span className="badge badge-emerald">已連線</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: SETTINGS */}
            {activeTab === "settings" && (
              <div className="card" style={{ maxWidth: 640, display: "grid", gap: 18 }}>
                <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>工作區與每日晨報設定</h2>
                <div>
                  <label className="field-label">訂閱方案</label>
                  <select
                    className="select"
                    value={data.user.plan}
                    onChange={(e) =>
                      void handleUpdateSettings({ plan: e.target.value as "explore" | "growth" | "accelerate" })
                    }
                  >
                    <option value="explore">Explore（1 網站 · 4 篇/月）</option>
                    <option value="growth">Growth（2 網站 · 12 篇/月）</option>
                    <option value="accelerate">Accelerate（5 網站 · 40 篇/月 · 6 大 AI）</option>
                  </select>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 14, background: "var(--bg-subtle)", borderRadius: 12 }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>每日 {data.user.dailyDigestHour} 在地時間進度晨報 Email</div>
                    <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>自動彙整流量變化、排名與 AI 提及率</div>
                  </div>
                  <button
                    type="button"
                    className={`btn btn-sm ${data.user.dailyDigestEnabled ? "btn-primary" : "btn-secondary"}`}
                    onClick={() => void handleUpdateSettings({ dailyDigestEnabled: !data.user!.dailyDigestEnabled })}
                  >
                    {data.user.dailyDigestEnabled ? "已開啟" : "已關閉"}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Add Site Modal */}
      {showAddSite && (
        <div className="modal-backdrop" onClick={() => setShowAddSite(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: "0 0 12px", fontSize: 21, fontWeight: 800 }}>新增網站並立即執行 16 項健檢</h2>
            <form onSubmit={handleAddSite} style={{ display: "grid", gap: 14 }}>
              <div>
                <label className="field-label">網站網域</label>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Globe size={16} color="var(--primary)" />
                  <input
                    className="input"
                    placeholder="yourshop.com"
                    value={newDomain}
                    onChange={(e) => setNewDomain(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="field-label">網站名稱（選填）</label>
                <input
                  className="input"
                  placeholder="例：台北精品咖啡官網"
                  value={newSiteName}
                  onChange={(e) => setNewSiteName(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">架站平台</label>
                <select
                  className="select"
                  value={newPlatform}
                  onChange={(e) =>
                    setNewPlatform(e.target.value as "shopify" | "wix" | "wordpress" | "shopline" | "custom")
                  }
                >
                  <option value="shopify">Shopify</option>
                  <option value="wix">Wix</option>
                  <option value="wordpress">WordPress / WooCommerce</option>
                  <option value="shopline">SHOPLINE</option>
                  <option value="custom">自訂網站 / 其他</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowAddSite(false)}>
                  取消
                </button>
                <button type="submit" className="btn btn-primary" disabled={Boolean(busyMsg)}>
                  {busyMsg ? "掃描中..." : "新增並執行掃描"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
