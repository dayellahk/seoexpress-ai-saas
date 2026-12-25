import React from "react";
import type { Metadata } from "next";
import { LandingSections } from "@/components/LandingSections";
import { getLocaleMeta, resolveLocale } from "@/lib/locales";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const meta = getLocaleMeta(locale);

  return {
    title:
      locale === "en"
        ? "SEOExpress.ai — Get found on Google & AI, on autopilot"
        : "SEOExpress.ai — 自動駕駛，讓你在 Google 和 AI 都被找到",
    description: `Autopilot Google SEO & AI GEO platform for ${meta.region} SMBs in 10 languages.`,
  };
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  return <LandingSections locale={locale} />;
}
