# aurora-kidz-website

Next.js (App Router) + React 19 + Tailwind CSS v4 project, deployable on Vercel.

## Development Server

Run `pnpm install` (or `npm install`) once, then `pnpm dev` (or `npm run dev`) to start the Next.js dev server on `http://localhost:3000`.

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `app/layout.tsx` - Root layout; sets `<html>`/`<body>`, page metadata, and imports `app/globals.css`
- `app/page.tsx` - The site's single page component (client component — uses `useState`/`useEffect`); the usual starting point for UI work
- `app/globals.css` - Global CSS entrypoint and Tailwind CSS v4 import
- `next.config.ts` - Next.js configuration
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
