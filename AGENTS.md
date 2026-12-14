# aurora-kidz-website

Next.js (App Router) + React 19 + Tailwind CSS v4 project, deployable on Vercel.

## Development Server

Run `pnpm install` (or `npm install`) once, then `pnpm dev` (or `npm run dev`) to start the Next.js dev server on `http://localhost:3000`.

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

The site is bilingual (French and English). Every page lives under `app/[lang]/` and is served at `/fr/...` and `/en/...`; page names are in English.

- `app/[lang]/layout.tsx` - Root layout; sets `<html lang>`/`<body>`, fonts (`next/font`), site-wide metadata, header, footer, and imports `app/globals.css`
- `app/[lang]/page.tsx` - Home page. Other pages: `programs/` (+ `bootcamp/`, `impact/`, `schoollab/`), `gallery/`, `impact/`, `news/`, `about/`, `donate/` (online donation to Mission 01 of the Impact tour, with `actions.ts` and the return page `thanks/`)
- `app/i18n/` - `fr.ts` and `en.ts` hold every text of the site (same shape); `config.ts` lists the languages. Add or change copy here, in both files
- `app/content/` - Data to replace with real content: `photos.ts`, `gallery.ts` (albums), `testimonials.ts` (videos and quotes), `sessions.ts` (Bootcamp sessions), `stats.ts` (impact figures), `campaign.ts` (the announcement that alternates with the home hero between two dates; `null` when there is none), `tour.ts` (the Impact tour: film, missions and their needs, reports, partners). Each file has a flag marking its entries as samples
- `app/components/` - Shared components. Server components by default; the interactive ones (`Navbar`, `Testimonials`, `GalleryTimeline`, `Lightbox`, `DonationWidget`, `MissionDonationForm`, `SchoolForm`, `NewsList`…) start with `'use client'` and receive their texts as props
- `app/lib/saspay.ts` - SasPay payment client (server only): payment pages, their status, amount collected
- `app/lib/supabase.ts` - the site's database (Supabase), server only: `db()` calls its REST API for every table. `donations.ts` - the record of donations; `donationSync.ts` keeps it in step with SasPay; `settings.ts` - settings changed from /admin; `currency.ts` - the CDF → USD rate for display; `adminAuth.ts` - the /admin password
- `app/admin/` - the back-office at `/admin` (French only, own root layout, outside `[lang]`, skipped by `proxy.ts`). `/admin` is the login; each section is a folder with its page and its actions, listed in `AdminShell.tsx`: `donations/` (amounts, list, donations received outside the site, SasPay sync, CSV export) and `settings/` (exchange rate). Every page calls `requireAdmin()`, every action `isAdmin()`
- `supabase/migrations/` - the database tables, one numbered file per change (`001_donations.sql`, `002_settings.sql`…), each run once, in order, in the Supabase SQL editor. A new table of the site = a new file
- `app/lib/site.ts` - Site facts (URL, email, WhatsApp number, list of routes) and link helpers; `app/lib/seo.ts` - page metadata (canonical, hreflang, social cards) and JSON-LD
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, `app/icon.png`, `app/apple-icon.png`, `app/[lang]/opengraph-image.tsx` - SEO files. A new page must be added to `routes` in `app/lib/site.ts` to appear in the sitemap
- `proxy.ts` - Sends addresses without a language (`/`, `/about`) to the visitor's language
- `app/globals.css` - Global CSS entrypoint and Tailwind CSS v4 import; design tokens in `@theme`, component classes in `@layer components`
- `next.config.ts` - Next.js configuration; redirects from the previous French-only URLs
- `docs/` - Not part of the app (git-ignored): audit and redesign PDFs, the validated static mockup (`docs/maquette/`), and the previous version of the pages (`docs/ancien-site/`)
- `public/logo.png` - The Aurora Kidz logo (header, share image, structured data)
- `postcss.config.mjs` - PostCSS config wiring up the `@tailwindcss/postcss` plugin
- `package.json` - Project dependencies and the Next.js build, dev, start, and lint scripts
- `.mise.toml` - Toolchain versions for Node.js and pnpm
- `src/imports/` - Reference design material (original Figma export/prompt), not imported by app code

## Pages not open yet

Only `/donate` is open. While `siteOpen` is `false` (`app/lib/site.ts`), every other page shows "under construction" (`app/components/UnderConstruction.tsx`), is kept out of the sitemap and of search engines, and the site's header and footer are not sent. The real pages wait beside their address as `page.hidden.tsx`, which Next.js does not serve.

- To open everything: rename each `page.hidden.tsx` to `page.tsx` (the home one replaces `app/[lang]/page.tsx`) and set `siteOpen` to `true`.
- `app/[lang]/donate/general.hidden.tsx` is the former general donation page, replaced by the Mission 01 page.
- `/donate/mission` (the first address of the donation page) redirects to `/donate`.

## Dependencies

- Runtime: React 19 and React DOM 19
- Framework: Next.js (App Router)
- Styling: Tailwind CSS v4 with the `@tailwindcss/postcss` plugin
- Build tooling: TypeScript 5.7

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/postcss` plugin configured in `postcss.config.mjs`. `app/globals.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `app/globals.css`. This scaffold does not need a `tailwind.config.js` file.

`app/layout.tsx` imports `app/globals.css`, so global font wiring belongs there. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

## Deployment

The app is a standard Next.js project that deploys to Vercel: push the repo and import it in Vercel, or run `vercel` from the project root.

Online donations (`/donate`) go through SasPay (https://docs.saspay.me) and use these environment variables, set in Vercel (Settings → Environment Variables) or in `.env.local`:

- `SASPAY_SECRET_KEY` - the API key from app.saspay.me → Developer, with the `PAYIN` scope. `sk_test_…` is sent to the sandbox host (no real money, the page shows "test mode"), `sk_live_…` to the live host and takes real payments. SasPay picks the environment from the host, not the key: never send a test key to `api.saspay.me`. Without it, the donation form invites visitors to write to the team instead. Redeploy after changing it.
- `SASPAY_CUSTOMER_EMAIL` (optional) - the address sent to SasPay for mobile money donations, where the form asks no email (SasPay requires one). Not shown on the site. Without it, `site.email` is sent.
- `SASPAY_WEBHOOK_SECRET` (optional) - the signing secret of the webhook created in app.saspay.me → Webhooks, URL `https://<site>/api/saspay/webhook`, events `transaction.success`, `transaction.failed`, `transaction.cancelled`. It refreshes the "amount collected" as soon as a payment settles; without it, the amount refreshes every 5 minutes.

The Mission 01 donation page (`/donate`) stands on its own: `app/components/SiteChrome.tsx` hides the site header, footer and phone bar there. Its texts are in `app/i18n/fr-mission.ts` and `en-mission.ts`, its styles in `app/[lang]/donate.css` (all under `.page-mission`), and the facts still to supply (goal, exchange rate, budget, videos, equipment) in `app/content/missionPage.ts`: an empty value is not shown. It only collects for `missionPage.mission`.

- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (optional, recommended on Vercel) - share the attempt limits (`app/lib/rateLimit.ts`) between all server instances. Without them each instance counts on its own.
- `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (optional) - the Supabase project (Project Settings → API) that holds the site's data (donations, settings, and more to come; `app/lib/supabase.ts`). The key is the secret one (`sb_secret_…` or the former `service_role`): server only, never `NEXT_PUBLIC_`. Create the tables with `supabase/migrations/`. Without them nothing is stored and donations still work.
- `ADMIN_PASSWORD` (at least 12 characters) - opens `/admin`. Changing it signs everyone out.

The record: an online donation is written `pending` when the payment starts and marked `paid` only once `/verify/` answered `SUCCESS` (waiting screen, thank-you page, webhook, or the admin's "Synchroniser avec SasPay", which also brings in paid donations SasPay knows and the record does not). Donations received outside the site (`source = manual`) are typed in `/admin` and added to the amount shown on `/donate`; the online part of that amount still comes from SasPay itself, so nothing is counted twice.

Amounts in francs are also shown in dollars (`app/lib/currency.ts`), for display only: the rate is the fixed one set in /admin → Réglages, else the day's rate from a free public source (refreshed every 6 hours), else `cdfPerUsd` in `missionPage.ts`. Each new donation keeps the day's rate (`cdf_per_usd`) for the books.

Meta Pixel (`app/components/MetaPixel.tsx`, id in `site.metaPixelId`, replaced by `NEXT_PUBLIC_META_PIXEL_ID` if set; empty turns it off): on the public pages only, not /admin. PageView on every page, InitiateCheckout when a donation is sent, Donate once a payment is confirmed (waiting screen or thank-you page, counted once per payment through an anonymous key, `donationKey`), in dollars when a rate is known. No name, phone or email is sent to Meta.

How a donation is paid: mobile money (CDF, networks of the DRC listed in `missionDonation` in `app/content/tour.ts`) goes through `POST /payments/softpay/` with an `Idempotency-Key`; the request arrives on the donor's phone and the form waits, asking `/verify/` every 4 seconds. Cards (USD) go through a SasPay payment page (`/checkout-sessions/`), then back to `thanks/`. A donation counts as paid only when `GET /payments/{id}/verify/` answers `SUCCESS` (`app/lib/saspay.ts`); the webhook (`app/api/saspay/webhook/route.ts`) never does more than refresh the amount collected. That amount ties mobile money payments to their mission by their description (`missionPaymentLabel`): do not change it during a mission.

To test in the sandbox (`sk_test_` key), the last digit of the phone number decides the outcome: `0` paid, `1` failed, `2` insufficient balance, `9` stays pending.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
