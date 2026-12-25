"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy, Download, Plus, Trash2 } from "lucide-react";

interface LlmsPageItem {
  title: string;
  url: string;
  note: string;
}

export function LlmsTxtGeneratorTool() {
  const [siteName, setSiteName] = useState("Bloom & Co. 花藝旗艦店");
  const [summary, setSummary] = useState(
    "香港與台北在地鮮花與永生花電商，提供每日下午 3 點前下單當日專車送達服務。"
  );
  const [details, setDetails] = useState(
    "配送範圍涵蓋港九新界與雙北地區，提供透明定價、免費手寫卡片與到貨拍照回傳。"
  );
  const [pages, setPages] = useState<LlmsPageItem[]>([
    { title: "當日送達鮮花束", url: "https://bloomandco.hk/collections/same-day", note: "最受歡迎的每日精選花束與價格" },
    { title: "企業開幕花籃", url: "https://bloomandco.hk/collections/opening", note: "商業祝賀花籃與客製賀詞服務" },
    { title: "常見問題與配送政策", url: "https://bloomandco.hk/faq", note: "截單時間、運費與保鮮退換貨保證" },
  ]);
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    const lines = [
      `# ${siteName.trim() || "My Website"}`,
      "",
      `> ${summary.trim()}`,
      "",
      details.trim(),
      "",
      "## Key Pages",
      ...pages
        .filter((p) => p.title.trim() && p.url.trim())
        .map((p) => `- [${p.title.trim()}](${p.url.trim()})${p.note.trim() ? `: ${p.note.trim()}` : ""}`),
      "",
    ];
    return lines.join("\n");
  }, [siteName, summary, details, pages]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
    } catch {
      // ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "llms.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid-2" style={{ alignItems: "start" }}>
      <div className="card" style={{ display: "grid", gap: 14 }}>
        <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>設定你的品牌 llms.txt</h2>
        <div>
          <label className="field-label">品牌 / 網站名稱</label>
          <input className="input" value={siteName} onChange={(e) => setSiteName(e.target.value)} />
        </div>
        <div>
          <label className="field-label">一句話品牌定位（AI 摘要核心）</label>
          <textarea className="textarea" rows={2} value={summary} onChange={(e) => setSummary(e.target.value)} />
        </div>
        <div>
          <label className="field-label">補充特色與服務承諾</label>
          <textarea className="textarea" rows={2} value={details} onChange={(e) => setDetails(e.target.value)} />
        </div>

        <div style={{ display: "grid", gap: 10 }}>
          <label className="field-label" style={{ marginBottom: 0 }}>重點推薦頁面清單</label>
          {pages.map((p, idx) => (
            <div key={idx} style={{ background: "var(--bg-subtle)", padding: 12, borderRadius: 12, display: "grid", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ fontSize: 12.5 }}>頁面 #{idx + 1}</strong>
                {pages.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setPages((prev) => prev.filter((_, i) => i !== idx))}
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
              <input
                className="input"
                placeholder="頁面標題"
                value={p.title}
                onChange={(e) =>
                  setPages((prev) => prev.map((row, i) => (i === idx ? { ...row, title: e.target.value } : row)))
                }
              />
              <input
                className="input"
                placeholder="https://..."
                value={p.url}
                onChange={(e) =>
                  setPages((prev) => prev.map((row, i) => (i === idx ? { ...row, url: e.target.value } : row)))
                }
              />
              <input
                className="input"
                placeholder="簡短說明"
                value={p.note}
                onChange={(e) =>
                  setPages((prev) => prev.map((row, i) => (i === idx ? { ...row, note: e.target.value } : row)))
                }
              />
            </div>
          ))}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setPages((prev) => [...prev, { title: "", url: "", note: "" }])}
          >
            <Plus size={15} /> 新增重點頁面
          </button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>llms.txt 即時預覽</h2>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? "已複製" : "複製內容"}</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleDownload}>
              <Download size={14} />
              <span>下載 llms.txt</span>
            </button>
          </div>
        </div>
        <pre className="code-block">{output}</pre>
        <p style={{ margin: "12px 0 0", fontSize: 13, color: "var(--text-muted)" }}>
          下載後請上傳至你的網站根目錄（例如 <code>https://yourshop.com/llms.txt</code>），即可讓 ChatGPT、Claude 與 Perplexity 直接讀取。
        </p>
      </div>
    </div>
  );
}
