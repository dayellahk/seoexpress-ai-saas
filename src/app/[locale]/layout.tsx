import React from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SupportWidget } from "@/components/SupportWidget";
import { isValidLocale, LOCALE_CODES } from "@/lib/locales";

export function generateStaticParams() {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SiteHeader locale={locale} />
      <main style={{ flex: 1 }}>{children}</main>
      <SiteFooter locale={locale} />
      <SupportWidget locale={locale} />
    </div>
  );
}
