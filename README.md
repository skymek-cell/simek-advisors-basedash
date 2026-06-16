# Simek Advisors — Basedash Variant

The Basedash-styled visual variant of the Simek Advisors marketing site.
Sister project to `../Airtable_website/` (the editorial-Airtable variant).

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4 (CSS-first via `@theme` in `app/globals.css`)
- Geist via `next/font/google`
- Vitest + RTL + jest-axe
- Calendly popup widget (lazy-loaded on click)
- Deployed on Vercel as a separate project from the Airtable variant

See `../docs/superpowers/specs/2026-06-15-simek-advisors-basedash-variant-design.md` for design rationale.

## Develop

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Test

```bash
npx vitest run        # one-shot (avoids the pnpm deps-status gate)
npx vitest            # watch mode
```

## Build

```bash
pnpm --config.verify-deps-before-run=false build
```

## Placeholders to swap before launch

| Placeholder | File | Purpose |
|---|---|---|
| `CALENDLY_URL` | `components/CalendlyButton.tsx` | Calendly popup target |
| `LINKEDIN_URL` | `components/sections/Footer.tsx` | LinkedIn profile URL |
| `SITE_URL` | `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts` | Custom domain when bought |
| `public/og.svg` | (currently SVG) | Replace with 1200×630 PNG before launch — some social platforms don't render SVG OG images |

## Notes

- `pnpm build` and `pnpm test` use `--config.verify-deps-before-run=false` to bypass the pnpm ignored-builds gate for `sharp` and `unrs-resolver`. Optionally run `pnpm approve-builds` interactively to permanently allow these scripts.
