"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy, Download, Plus, Trash2 } from "lucide-react";

type SchemaKind = "LocalBusiness" | "FAQPage" | "Article" | "Product";

const LOCAL_BUSINESS_SUBTYPES = [
  "LocalBusiness",
  "Florist",
  "CafeOrCoffeeShop",
  "Restaurant",
  "Store",
  "HealthAndBeautyBusiness",
  "Dentist",
  "ExerciseGym",
  "Bakery",
  "ClothingStore",
  "HomeGoodsStore",
  "ProfessionalService",
  "Hotel",
];

export function SchemaGeneratorTool() {
  const [kind, setKind] = useState<SchemaKind>("LocalBusiness");
  const [copied, setCopied] = useState(false);

  // LocalBusiness state
  const [bizSubtype, setBizSubtype] = useState("Florist");
  const [bizName, setBizName] = useState("Bloom & Co. 花藝工作室");
  const [bizUrl, setBizUrl] = useState("https://bloomandco.hk");
  const [bizPhone, setBizPhone] = useState("+852 3468 4886");
  const [bizAddress, setBizAddress] = useState("香港中環皇后大道中 88 號");
  const [bizCity, setBizCity] = useState("Hong Kong");
  const [bizPriceRange, setBizPriceRange] = useState("$$");

  // FAQ state
  const [faqs, setFaqs] = useState([
    { q: "下午幾點前下單可以當日送達？", a: "每日下午 3:00 前完成付款，即可安排專車當日送達指定地區。" },
    { q: "可以客製化祝福卡片與色系嗎？", a: "可以，結帳時備註收件人姓名與卡片內容，花藝師會免費為您手寫附贈。" },
  ]);

  // Article state
  const [artHeadline, setArtHeadline] = useState("2026 香港當日送達鮮花挑選完整指南");
  const [artAuthor, setArtAuthor] = useState("Bloom & Co. 編輯團隊");
  const [artDate, setArtDate] = useState("2026-12-24");
  const [artUrl, setArtUrl] = useState("https://bloomandco.hk/blog/same-day-flowers");

  // Product state
  const [prodName, setProdName] = useState("晨光永生玫瑰手綁花束");
  const [prodDesc, setProdDesc] = useState("嚴選厄瓜多鮮花與尤加利葉，附專屬保水提袋與祝福卡片。");
  const [prodPrice, setProdPrice] = useState("680");
  const [prodCurrency, setProdCurrency] = useState("HKD");
  const [prodBrand, setProdBrand] = useState("Bloom & Co.");

  const jsonObject = useMemo(() => {
    if (kind === "LocalBusiness") {
      return {
        "@context": "https://schema.org",
        "@type": bizSubtype,
        name: bizName,
        url: bizUrl,
        telephone: bizPhone,
        priceRange: bizPriceRange,
        address: {
          "@type": "PostalAddress",
          streetAddress: bizAddress,
          addressLocality: bizCity,
        },
      };
    }
    if (kind === "FAQPage") {
      return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs
          .filter((f) => f.q.trim() && f.a.trim())
          .map((f) => ({
            "@type": "Question",
            name: f.q.trim(),
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a.trim(),
            },
          })),
      };
    }
    if (kind === "Article") {
      return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: artHeadline,
        author: { "@type": "Organization", name: artAuthor },
        datePublished: artDate,
        mainEntityOfPage: artUrl,
      };
    }
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: prodName,
      description: prodDesc,
      brand: { "@type": "Brand", name: prodBrand },
      offers: {
        "@type": "Offer",
        priceCurrency: prodCurrency,
        price: prodPrice,
        availability: "https://schema.org/InStock",
      },
    };
  }, [
    kind,
    bizSubtype,
    bizName,
    bizUrl,
    bizPhone,
    bizPriceRange,
    bizAddress,
    bizCity,
    faqs,
    artHeadline,
    artAuthor,
    artDate,
    artUrl,
    prodName,
    prodDesc,
    prodBrand,
    prodCurrency,
    prodPrice,
  ]);

  const scriptOutput = `<script type="application/ld+json">\n${JSON.stringify(jsonObject, null, 2)}\n</script>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(scriptOutput);
    } catch {
      // ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(jsonObject, null, 2)], { type: "application/ld+json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${kind.toLowerCase()}-schema.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div className="pill-tabs" role="tablist">
          {(["LocalBusiness", "FAQPage", "Article", "Product"] as SchemaKind[]).map((k) => (
            <button
              key={k}
              type="button"
              className={`pill-tab ${kind === k ? "active" : ""}`}
              onClick={() => setKind(k)}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="card" style={{ display: "grid", gap: 14 }}>
          <h2 style={{ margin: "0 0 4px", fontSize: 19, fontWeight: 800 }}>填寫 {kind} 欄位</h2>

          {kind === "LocalBusiness" && (
            <>
              <div>
                <label className="field-label">商家類型（13 種常用子類）</label>
                <select className="select" value={bizSubtype} onChange={(e) => setBizSubtype(e.target.value)}>
                  {LOCAL_BUSINESS_SUBTYPES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">商家名稱</label>
                <input className="input" value={bizName} onChange={(e) => setBizName(e.target.value)} />
              </div>
              <div>
                <label className="field-label">官方網址</label>
                <input className="input" value={bizUrl} onChange={(e) => setBizUrl(e.target.value)} />
              </div>
              <div className="grid-2" style={{ gap: 12 }}>
                <div>
                  <label className="field-label">聯絡電話</label>
                  <input className="input" value={bizPhone} onChange={(e) => setBizPhone(e.target.value)} />
                </div>
                <div>
                  <label className="field-label">價位區間</label>
                  <input className="input" value={bizPriceRange} onChange={(e) => setBizPriceRange(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="field-label">街道地址</label>
                <input className="input" value={bizAddress} onChange={(e) => setBizAddress(e.target.value)} />
              </div>
              <div>
                <label className="field-label">城市</label>
                <input className="input" value={bizCity} onChange={(e) => setBizCity(e.target.value)} />
              </div>
            </>
          )}

          {kind === "FAQPage" && (
            <>
              {faqs.map((item, idx) => (
                <div key={idx} style={{ background: "var(--bg-subtle)", padding: 14, borderRadius: 14, display: "grid", gap: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ fontSize: 13 }}>問答 #{idx + 1}</strong>
                    {faqs.length > 1 && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setFaqs((prev) => prev.filter((_, i) => i !== idx))}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  <input
                    className="input"
                    placeholder="問題"
                    value={item.q}
                    onChange={(e) =>
                      setFaqs((prev) => prev.map((row, i) => (i === idx ? { ...row, q: e.target.value } : row)))
                    }
                  />
                  <textarea
                    className="textarea"
                    rows={2}
                    placeholder="回答"
                    value={item.a}
                    onChange={(e) =>
                      setFaqs((prev) => prev.map((row, i) => (i === idx ? { ...row, a: e.target.value } : row)))
                    }
                  />
                </div>
              ))}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setFaqs((prev) => [...prev, { q: "", a: "" }])}
              >
                <Plus size={15} /> 新增一組問答
              </button>
            </>
          )}

          {kind === "Article" && (
            <>
              <div>
                <label className="field-label">文章標題 (Headline)</label>
                <input className="input" value={artHeadline} onChange={(e) => setArtHeadline(e.target.value)} />
              </div>
              <div>
                <label className="field-label">作者 / 品牌名稱</label>
                <input className="input" value={artAuthor} onChange={(e) => setArtAuthor(e.target.value)} />
              </div>
              <div>
                <label className="field-label">發佈日期</label>
                <input type="date" className="input" value={artDate} onChange={(e) => setArtDate(e.target.value)} />
              </div>
              <div>
                <label className="field-label">文章網址</label>
                <input className="input" value={artUrl} onChange={(e) => setArtUrl(e.target.value)} />
              </div>
            </>
          )}

          {kind === "Product" && (
            <>
              <div>
                <label className="field-label">商品名稱</label>
                <input className="input" value={prodName} onChange={(e) => setProdName(e.target.value)} />
              </div>
              <div>
                <label className="field-label">品牌名稱</label>
                <input className="input" value={prodBrand} onChange={(e) => setProdBrand(e.target.value)} />
              </div>
              <div>
                <label className="field-label">商品描述</label>
                <textarea className="textarea" rows={3} value={prodDesc} onChange={(e) => setProdDesc(e.target.value)} />
              </div>
              <div className="grid-2" style={{ gap: 12 }}>
                <div>
                  <label className="field-label">價格</label>
                  <input className="input" value={prodPrice} onChange={(e) => setProdPrice(e.target.value)} />
                </div>
                <div>
                  <label className="field-label">幣別</label>
                  <select className="select" value={prodCurrency} onChange={(e) => setProdCurrency(e.target.value)}>
                    <option value="TWD">TWD (NT$)</option>
                    <option value="HKD">HKD (HK$)</option>
                    <option value="USD">USD (US$)</option>
                    <option value="SGD">SGD (S$)</option>
                    <option value="JPY">JPY (¥)</option>
                  </select>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
            <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>即時 JSON-LD 程式碼預覽</h2>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? "已複製" : "複製 HTML 標籤"}</span>
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleDownload}>
                <Download size={14} />
                <span>下載 .json</span>
              </button>
            </div>
          </div>
          <pre className="code-block">{scriptOutput}</pre>
          <p style={{ margin: "12px 0 0", fontSize: 13, color: "var(--text-muted)" }}>
            將上方完整 <code>&lt;script type=&quot;application/ld+json&quot;&gt;</code> 貼入網站的 <code>&lt;head&gt;</code> 區塊即可。
          </p>
        </div>
      </div>
    </div>
  );
}
