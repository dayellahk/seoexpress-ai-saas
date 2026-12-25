# REA (Reverse Engineer Anything) Analysis & Reconstruction Report

This project was architected and cleanly reconstructed by analyzing `https://www.seoexpress.ai/zh-tw` using **[morluto/rea](https://github.com/morluto/rea)** (`rea-agents` CLI) together with public browser inspection.

## 1. REA Analysis Pipeline Executed

The following official REA commands were executed against the public marketing routes (`/zh-tw`, `/zh-tw/tools`, `/zh-tw/pricing`):

1. **Bounded Browser Scenario Capture**
   ```bash
   npx -y rea-agents@latest capture-browser-scenario scenario.json \
     --detail summary \
     --evidence_output evidence-bundle.json --json
   ```
   - Captured **478 network transactions** across 3 public route transitions (`zh-tw`, `zh-tw/tools`, `zh-tw/pricing`) in Chromium (`159.0.8154.6`) with `locale: zh-TW`, `timezone: Asia/Taipei`.
   - Observed origins: `https://www.seoexpress.ai` (394), `fonts.gstatic.com` (72), `supabase.co` storage (6), `fonts.googleapis.com` (4).
   - Observed resource breakdown: 154 scripts, 80 fonts, 33 images, 21 stylesheets, 4 documents.

2. **Web Script Export**
   ```bash
   npx -y rea-agents@latest export-web-scripts capture.json exported-scripts --json
   ```
   - Exported **154 script records** resolving to **50 unique deduplicated JavaScript modules** (`271,094` bytes) with verified SHA-256 manifests.

3. **Static JavaScript Application Analysis**
   ```bash
   npx -y rea-agents@latest analyze-javascript-application exported-scripts/files \
     --semantic-analysis structure-only \
     --detail summary \
     --evidence_output js-analysis-bundle.json --json
   ```
   - Parsed **50/50** JavaScript modules with **0 parse failures** across **52,806 AST nodes**.
   - Extracted **207 static findings** including 127 JS modules, 33 JS assets, 5 route/endpoint candidates, and 2 `sessionStorage` bindings.

## 2. Observed Architecture vs. Clean-Room Implementation

| Dimension | Observed on `seoexpress.ai/zh-tw` | Reconstructed in `seoexpress-ai-saas` |
| --- | --- | --- |
| **Framework** | Nuxt 3 (Vue 3) + Tailwind CSS (`/_nuxt/*.js`) | Next.js App Router (React 19, TypeScript) + Vanilla CSS Design System |
| **Typography** | `Plus Jakarta Sans` + `Noto Sans TC` | `Plus Jakarta Sans` + `Noto Sans TC` via `next/font/google` |
| **Visual System** | Warm ivory dotted grid (`.dots`), crisp white cards, violet primary, amber `#FBBF24` accent & hand-drawn `.squiggle` | Exact semantic token architecture in `src/app/globals.css` |
| **Locales** | 10 locales (`zh-tw`, `en`, `zh-cn`, `jp`, `kr`, `th`, `ms`, `vi`, `id`, `tl`) | Dynamic `/[locale]` routing across all 10 locales with `zh-tw` default |
| **Free Tools** | `robots-checker`, `schema-generator`, `llms-txt-generator`, `internal-link-tools` | 4 fully working tools with live HTTP backend checks & client-side generators |
| **SaaS Workspace** | `/app` dashboard (Home, Google Search, AI Visibility, Content, Reports, Integrations, Settings) | Full authenticated `/app` SaaS workspace + session auth + file-backed persistent DB |
| **Audit Engine** | 16-point SEO/GEO checks + 14-chapter audit report | Live HTML/robots/llms/sitemap analyzer generating full 14-chapter reports (`POST /api/audit`) |
| **Self-SEO/GEO** | `/robots.txt`, `/sitemap.xml`, `/llms.txt`, JSON-LD schemas | Built-in `/robots.txt`, dynamic `/sitemap.xml`, `/llms.txt`, and JSON-LD |
