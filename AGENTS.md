# aurora-kidz-website

Next.js (App Router) + React 19 + Tailwind CSS v4 project, deployable on Vercel.

## Development Server

Run `pnpm install` (or `npm install`) once, then `pnpm dev` (or `npm run dev`) to start the Next.js dev server on `http://localhost:3000`.

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

The site is bilingual (French and English). Every page lives under `app/[lang]/` and is served at `/fr/...` and `/en/...`; page names are in English.

- `app/[lang]/layout.tsx` - Root layout; sets `<html lang>`/`<body>`, fonts (`next/font`), site-wide metadata, header, footer, and imports `app/globals.css`
- `app/[lang]/page.tsx` - Home page. Other pages: `programs/` (+ `bootcamp/`, `impact/`, `schoollab/`), `gallery/`, `impact/`, `news/`, `about/`, `donate/`
- `app/i18n/` - `fr.ts` and `en.ts` hold every text of the site (same shape); `config.ts` lists the languages. Add or change copy here, in both files
- `app/content/` - Data to replace with real content: `photos.ts`, `gallery.ts` (albums), `testimonials.ts` (videos and quotes), `sessions.ts` (Bootcamp sessions), `stats.ts` (impact figures), `campaign.ts` (the announcement that alternates with the home hero between two dates; `null` when there is none). Each file has a flag marking its entries as samples
- `app/components/` - Shared components. Server components by default; the interactive ones (`Navbar`, `Testimonials`, `GalleryTimeline`, `Lightbox`, `DonationWidget`, `SchoolForm`, `NewsList`…) start with `'use client'` and receive their texts as props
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

## Dependencies

- Runtime: React 19 and React DOM 19
- Framework: Next.js (App Router)
- Styling: Tailwind CSS v4 with the `@tailwindcss/postcss` plugin
- Build tooling: TypeScript 5.7

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/postcss` plugin configured in `postcss.config.mjs`. `app/globals.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `app/globals.css`. This scaffold does not need a `tailwind.config.js` file.

`app/layout.tsx` imports `app/globals.css`, so global font wiring belongs there. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

## Deployment

The app is a standard Next.js project with no server-only code, so it deploys to Vercel with zero configuration: push the repo and import it in Vercel, or run `vercel` from the project root.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
