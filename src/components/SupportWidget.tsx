"use client";

import React, { useState } from "react";
import { CheckCircle2, HelpCircle, Send, X } from "lucide-react";
import { getDictionary, type LocaleCode } from "@/lib/locales";

export function SupportWidget({ locale }: { locale: LocaleCode }) {
  const dict = getDictionary(locale);
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(dict.support.topics[0]);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, email, message }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || "送出失敗，請稍後再試。");
      }
      setSent(true);
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "送出失敗");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className="support-fab"
        onClick={() => {
          setOpen(true);
          setSent(false);
        }}
        aria-label={dict.support.title}
        id="support-fab-btn"
      >
        <HelpCircle size={26} />
      </button>

      {open && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>{dict.support.title}</h3>
              <button
                type="button"
                className="icon-pill-btn icon-circle-btn"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
            <p style={{ margin: "0 0 18px", fontSize: 14, color: "var(--text-secondary)" }}>
              {dict.support.subtitle}
            </p>

            {sent ? (
              <div
                style={{
                  background: "var(--emerald-soft)",
                  color: "#065f46",
                  padding: 18,
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={20} />
                <span>{dict.support.sent}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
                <div>
                  <label className="field-label" htmlFor="support-topic">
                    {dict.support.topicLabel}
                  </label>
                  <select
                    id="support-topic"
                    className="select"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    {dict.support.topics.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="field-label" htmlFor="support-email">
                    {dict.support.emailLabel}
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    required
                    className="input"
                    placeholder="you@yourshop.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="support-message">
                    {dict.support.messageLabel}
                  </label>
                  <textarea
                    id="support-message"
                    required
                    rows={4}
                    className="textarea"
                    placeholder="例：我的商店是 myshop.com（Shopify），想了解免費試用與繁中文章發佈流程..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {error && (
                  <p style={{ margin: 0, color: "var(--rose)", fontSize: 13.5, fontWeight: 600 }}>{error}</p>
                )}

                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  <Send size={15} />
                  <span>{submitting ? "送出中..." : dict.support.submit}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
