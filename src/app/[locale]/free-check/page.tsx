import React from "react";
import { FreeCheckClient } from "@/components/FreeCheckClient";
import { resolveLocale } from "@/lib/locales";

export default async function FreeCheckPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ domain?: string }>;
}) {
  const { locale: raw } = await params;
  const { domain } = await searchParams;
  const locale = resolveLocale(raw);

  return (
    <section className="ambient-hero" style={{ padding: "56px 0 88px" }}>
      <div className="container">
        <FreeCheckClient locale={locale} initialDomain={domain || ""} />
      </div>
    </section>
  );
}
