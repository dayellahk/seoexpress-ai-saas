"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

function SignupFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPlan = (searchParams.get("plan") as "explore" | "growth" | "accelerate") || "growth";
  const initialLocale = searchParams.get("locale") || "zh-tw";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [domain, setDomain] = useState("");
  const [plan, setPlan] = useState<"explore" | "growth" | "accelerate">(initialPlan);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, domain, plan, locale: initialLocale }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "註冊失敗");
      router.push("/app");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "註冊失敗");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ width: "100%", maxWidth: 480, padding: 34 }}>
      <div style={{ textAlign: "center", marginBottom: 22 }}>
        <Link href="/zh-tw">
          <BrandLogo size="lg" />
        </Link>
        <h1 style={{ fontSize: 24, fontWeight: 800, margin: "16px 0 6px" }}>開始 7 天免費試用</h1>
        <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
          今天 $0 · 2 分鐘完成首次全站 SEO & GEO 掃描
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
        <div>
          <label className="field-label" htmlFor="signup-name">商家 / 聯絡人名稱</label>
          <input
            id="signup-name"
            className="input"
            placeholder="例：王小美 · 台北選物店"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="signup-email">工作 Email</label>
          <input
            id="signup-email"
            type="email"
            className="input"
            placeholder="you@yourshop.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="signup-password">設定密碼（至少 6 碼）</label>
          <input
            id="signup-password"
            type="password"
            minLength={6}
            className="input"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="signup-domain">你的網站網址（選填，將自動執行首次掃描）</label>
          <input
            id="signup-domain"
            className="input"
            placeholder="yourshop.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="signup-plan">試用方案</label>
          <select
            id="signup-plan"
            className="select"
            value={plan}
            onChange={(e) => setPlan(e.target.value as "explore" | "growth" | "accelerate")}
          >
            <option value="explore">Explore（1 網站 · 4 篇/月）</option>
            <option value="growth">Growth（2 網站 · 12 篇/月 · 最受歡迎）</option>
            <option value="accelerate">Accelerate（5 網站 · 40 篇/月 · 全部 6 AI）</option>
          </select>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, fontSize: 12.5, color: "var(--text-secondary)" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <Check size={14} color="var(--emerald)" /> 含 1 次全站掃描 + 3 篇 AI 文章
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <Check size={14} color="var(--emerald)" /> 隨時一鍵取消
          </span>
        </div>

        {error && <p style={{ margin: 0, color: "var(--rose)", fontSize: 13.5, fontWeight: 600 }}>{error}</p>}

        <button type="submit" className="btn btn-primary" disabled={loading}>
          <span>{loading ? "建立帳號並初始化掃描..." : "免費建立帳號"}</span>
          <ArrowRight size={16} />
        </button>
      </form>

      <p style={{ textAlign: "center", marginTop: 18, marginBottom: 0, fontSize: 14, color: "var(--text-secondary)" }}>
        已經有帳號？{" "}
        <Link href="/login" style={{ color: "var(--primary)", fontWeight: 700 }}>
          立即登入
        </Link>
      </p>
    </div>
  );
}

export default function SignupPage() {
  return (
    <div className="ambient-hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <Suspense fallback={<div className="card">載入中...</div>}>
        <SignupFormInner />
      </Suspense>
    </div>
  );
}
