# Pavithra Chandrasekhar — Portfolio

A Next.js (App Router) + React + TypeScript portfolio with a Microsoft Fluent
theme and an animated Microsoft 365 Copilot ribbon.

## Run it

```bash
npm install     # install dependencies
npm run dev     # develop at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

## Content

All portfolio content (experience, certifications, education, skills, contact)
lives in **one file**: `src/data/portfolio.ts`. Edit that file to update the
site — every section reads from it.

Then run `npm run assets` (needs Node 22.18+ and Chrome) to regenerate the résumé PDF,
social preview image, and tab icons from the same file.

No phone number is displayed anywhere on the site; contact is LinkedIn and
email only.

## For search engines and AI agents

- Every page has a Markdown copy in `/md/`, built from `src/data/markdown.ts`. `.htaccess` serves it when a
  client sends `Accept: text/markdown`.
- `public/mcp.php` is a read-only MCP server at `/mcp`. It answers from those Markdown files, and
  `public/.well-known/mcp/server-card.json` describes it. It needs PHP 8.1 or later, so `next dev` can't run it.
- `src/data/legal.ts` states what the site collects. Check it before adding analytics, forms or embeds.
