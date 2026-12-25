import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_TC } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoTC = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-noto-tc",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SEOExpress.ai — 自動駕駛，讓你在 Google 和 AI 都被找到",
    template: "%s | SEOExpress.ai",
  },
  description:
    "協助 Shopify、Wix、WordPress 與亞洲中小企在 Google 排得更前並獲 ChatGPT、Gemini、Perplexity、DeepSeek、Claude 與 Meta AI 推薦——全程自動駕駛，支援 10 種語言。",
  keywords: [
    "SEO",
    "GEO",
    "AI SEO",
    "Generative Engine Optimization",
    "Shopify SEO",
    "WordPress SEO",
    "ChatGPT 推薦",
    "繁體中文 SEO",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SEOExpress.ai",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Autopilot SEO & GEO platform helping Asian SMBs rank on Google and get recommended by AI assistants in 10 languages.",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: "39",
      highPrice: "249",
    },
  };

  return (
    <html lang="zh-Hant" className={`${jakarta.variable} ${notoTC.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
