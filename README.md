# SEOExpress.ai SaaS Clone (Reconstructed with REA)

A full-stack **SEO & GEO (Generative Engine Optimization) AI Autopilot SaaS** replicating the user experience, Traditional Chinese (`zh-tw`) & 10-locale localization, 4 free SEO/GEO tools, 14-chapter audit reports, and authenticated `/app` dashboard of [seoexpress.ai/zh-tw](https://www.seoexpress.ai/zh-tw), architected via **[REA (`morluto/rea`)](https://github.com/morluto/rea)** analysis.

> See [docs/rea-analysis.md](./docs/rea-analysis.md) for the exact `rea-agents` CLI pipeline (`capture-browser-scenario`, `export-web-scripts`, `analyze-javascript-application`), captured network/AST metrics, and clean-room reconstruction mapping.

## Highlights

- **10-Locale Multilingual Marketing Site** (`/zh-tw`, `/en`, `/zh-cn`, `/jp`, `/kr`, `/th`, `/ms`, `/vi`, `/id`, `/tl`):
  - Full 17-section landing page: evergreen promo bar with one-click copy (`XMAS50`) + live countdown, sticky header, hero live domain scanner, 6-industry interactive Google + AI showcase switcher, SEO vs. GEO breakdown, Before/After table, 24/7 autopilot showcase with interactive checklist, platform tabs (`Shopify`, `Wix`, `WordPress`, `SHOPLINE`), interactive dashboard preview, 10-language writing preview, competitor matrix, NT$/HK$/US$ pricing with Yearly (-20%) toggle, 17-item FAQ accordion, and floating support modal.
  - 11 subpages: `/free-check`, `/pricing`, `/results` (14-chapter `bloomandco.hk` report), `/how-it-works`, `/integrations`, `/languages`, `/customer-stories`, `/learn`, `/research`, `/about`, and `/changelog`.
- **4 Functional Public SEO & GEO Tools** (`/[locale]/tools`):
  1. **AI Crawler `robots.txt` Checker** (`/tools/robots-checker`) — live HTTP lookup of `robots.txt`, `llms.txt`, `sitemap.xml`, and RFC-style evaluation of 16 crawlers (7 Answer bots, 2 Search bots, 7 Training bots).
  2. **JSON-LD Schema Generator** (`/tools/schema-generator`) — client-side builder for `LocalBusiness` (13 subtypes), `FAQPage`, `Article`, and `Product`.
  3. **`llms.txt` Generator** (`/tools/llms-txt-generator`) — live Markdown builder with copy & download.
  4. **Internal Link Tool** (`/tools/internal-link-tools`) — sitemap discovery & anchor-text HTML suggestions.
- **Authenticated SaaS Workspace** (`/login`, `/signup`, `/app`):
  - Scrypt password hashing + HMAC-SHA256 signed HTTP-only session cookies + persistent file-backed database (`data/db.json`, auto-seeded with a Demo workspace).
  - 7 active dashboard modules: **Home**, **Google Search SEO**, **AI Visibility GEO** (6 AI engines), **AI Content Autopilot** (10-language article generator & publisher), **14-Chapter Reports**, **Integrations** (Shopify/Wix/WordPress/Cafe24/SHOPLINE/Webhook), and **Settings** (plan & 08:00 daily digest).
- **Built-In Self-SEO & GEO**: `/robots.txt`, `/llms.txt`, dynamic `/sitemap.xml` across all 10 locales, and JSON-LD structured data.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (redirects to `/zh-tw`).

### Demo Workspace Account

Click **"一鍵體驗 Demo 商家帳號"** on `/login` or `/app`, or sign in with:
- **Email**: `demo@seoexpress.local`
- **Password**: `demo1234`

## Scripts

```bash
npm run dev     # Start local development server
npm run test    # Run Vitest unit tests (robots parser & 16-point audit engine)
npm run lint    # Run ESLint
npm run build   # Build production Next.js bundle
npm run start   # Start production server
```
