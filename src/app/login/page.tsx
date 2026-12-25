"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@seoexpress.local");
  const [password, setPassword] = useState("demo1234");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loginRequest = async (payload: { email?: string; password?: string; demo?: boolean }) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "登入失敗");
      router.push("/app");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "登入失敗");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ambient-hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div className="card" style={{ width: "100%", maxWidth: 440, padding: 34 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <Link href="/zh-tw">
            <BrandLogo size="lg" />
          </Link>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: "16px 0 6px" }}>登入控制台</h1>
          <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
            管理你的 Google SEO 分數、6 大 AI 推薦率與自動駕駛部落格
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          style={{ width: "100%", marginBottom: 18, borderColor: "var(--primary)", color: "var(--primary)" }}
          disabled={loading}
          onClick={() => void loginRequest({ demo: true })}
          id="demo-login-btn"
        >
          <Sparkles size={16} />
          <span>一鍵體驗 Demo 商家帳號（bloomandco.hk）</span>
        </button>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void loginRequest({ email, password });
          }}
          style={{ display: "grid", gap: 14 }}
        >
          <div>
            <label className="field-label" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              required
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="login-password">密碼</label>
            <input
              id="login-password"
              type="password"
              required
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p style={{ margin: 0, color: "var(--rose)", fontSize: 13.5, fontWeight: 600 }}>{error}</p>}
          <button type="submit" className="btn btn-primary" disabled={loading} id="login-submit-btn">
            <span>{loading ? "登入中..." : "登入"}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, marginBottom: 0, fontSize: 14, color: "var(--text-secondary)" }}>
          還沒有帳號？{" "}
          <Link href="/signup" style={{ color: "var(--primary)", fontWeight: 700 }}>
            立即開始 7 天免費試用
          </Link>
        </p>
      </div>
    </div>
  );
}
