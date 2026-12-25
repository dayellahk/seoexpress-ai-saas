"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Copy, Globe, Menu, Share2, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { getDictionary, getLocaleMeta, LOCALES, type LocaleCode } from "@/lib/locales";

export function SiteHeader({ locale }: { locale: LocaleCode }) {
  const dict = getDictionary(locale);
  const localeMeta = getLocaleMeta(locale);
  const pathname = usePathname() || `/${locale}`;

  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [countdown, setCountdown] = useState("9 天 08:27:58");

  useEffect(() => {
    const end = Date.now() + ((9 * 24 + 8) * 3600 + 27 * 60 + 58) * 1000;
    const tick = () => {
      const diff = Math.max(0, end - Date.now());
      const days = Math.floor(diff / 86400000);
      const hrs = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
      const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
      setCountdown(`${days} ${locale === "en" ? "d" : "天"} ${hrs}:${mins}:${secs}`);
    };
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [locale]);

  const navItems = [
    { href: `/${locale}/how-it-works`, label: dict.nav.howItWorks },
    { href: `/${locale}/results`, label: dict.nav.results },
    { href: `/${locale}/languages`, label: dict.nav.languages },
    { href: `/${locale}/customer-stories`, label: dict.nav.stories },
    { href: `/${locale}/pricing`, label: dict.nav.pricing },
    { href: `/${locale}/learn`, label: dict.nav.learn },
    { href: `/${locale}/research`, label: dict.nav.research },
    { href: `/${locale}/tools`, label: dict.nav.tools },
    { href: `/${locale}#faq`, label: dict.nav.faq },
  ];

  const switchLocalePath = (targetLocale: LocaleCode) => {
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length === 0) return `/${targetLocale}`;
    parts[0] = targetLocale;
    return `/${parts.join("/")}`;
  };

  const handleCopyPromo = async () => {
    try {
      await navigator.clipboard.writeText(dict.promo.code);
    } catch {
      // clipboard unavailable
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // clipboard unavailable
    }
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 1800);
  };

  return (
    <>
      <div className="promo-bar">
        <div className="promo-bar-inner">
          <span>{dict.promo.prefix}</span>
          <button
            type="button"
            className="promo-code-btn"
            onClick={handleCopyPromo}
            id="promo-copy-btn"
          >
            <span>{copiedCode ? dict.promo.copied : dict.promo.code}</span>
            {copiedCode ? <Check size={13} /> : <Copy size={13} />}
          </button>
          <span className="promo-timer">
            {countdown} {dict.promo.endsIn}
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <Link href={`/${locale}`} aria-label="SEOExpress.ai Home">
            <BrandLogo />
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} className={active ? "active" : ""}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-pill-btn icon-circle-btn"
              onClick={handleShare}
              title={copiedShare ? dict.nav.copiedUrl : dict.nav.share}
              aria-label={dict.nav.share}
            >
              {copiedShare ? <Check size={16} color="var(--emerald)" /> : <Share2 size={16} />}
            </button>

            <div className="dropdown-wrap">
              <button
                type="button"
                className="icon-pill-btn"
                onClick={() => setLangOpen((o) => !o)}
                aria-expanded={langOpen}
                id="language-switcher-btn"
              >
                <Globe size={15} color="var(--primary)" />
                <span>{localeMeta.label}</span>
                <ChevronDown size={14} />
              </button>
              {langOpen && (
                <div className="dropdown-menu" role="menu">
                  {LOCALES.map((loc) => (
                    <Link
                      key={loc.code}
                      href={switchLocalePath(loc.code)}
                      className={`dropdown-item ${loc.code === locale ? "active" : ""}`}
                      onClick={() => setLangOpen(false)}
                    >
                      <span>{loc.label}</span>
                      <span style={{ fontSize: 11.5, color: "var(--text-muted)" }}>{loc.code}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/login" className="btn btn-ghost btn-sm" id="header-login-link">
              {dict.nav.login}
            </Link>
            <Link href={`/${locale}/free-check`} className="btn btn-primary btn-sm" id="header-trial-cta">
              {dict.nav.freeTrial}
            </Link>

            <button
              type="button"
              className="icon-pill-btn icon-circle-btn mobile-menu-btn"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mobile-drawer">
            <div style={{ display: "grid", gap: 10 }}>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{ fontWeight: 600, padding: "6px 4px" }}
                >
                  {item.label}
                </Link>
              ))}
              <div style={{ display: "flex", gap: 10, paddingTop: 10, borderTop: "1px solid var(--border-subtle)" }}>
                <Link href="/app" className="btn btn-secondary btn-sm" onClick={() => setMobileOpen(false)}>
                  {dict.nav.dashboard}
                </Link>
                <Link href={`/${locale}/free-check`} className="btn btn-primary btn-sm" onClick={() => setMobileOpen(false)}>
                  {dict.nav.freeTrial}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
