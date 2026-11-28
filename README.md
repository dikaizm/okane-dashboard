# okane-dashboard

Dashboard for the Okane lead-intelligence platform — Next.js 16 (App Router, Cache Components), Tailwind 4, Recharts.
API: [okane-api](https://github.com/dikaizm/okane-api) (VPS). Production: https://okane-dashboard.vercel.app

## Run locally

```sh
cp .env.example .env.local   # API_URL, API_TOKEN (= API's ADMIN_TOKEN), SESSION_SECRET (openssl rand -hex 32)
pnpm install
pnpm dev                     # :3000, needs okane-api running
```

Login uses the API's `OWNER_PASSWORD` (`POST /api/owner/verify`, shared lockout). The admin token stays server-side:
every page and server action calls the API from the server; PDFs and page renders load straight from the API through
signed, expiring URLs.

## PWA

Installable (Chrome/Edge: install icon in the address bar; Android: "Add to Home screen"; iOS Safari: Share → Add to
Home Screen). `src/app/manifest.ts` + icons in `public/` (source: `src/app/icon.svg`). `public/sw.js` caches only
content-hashed `/_next/static/*`; pages are never cached (private live data) and fall back to `public/offline.html`
when offline. Bump `VERSION` in `sw.js` to purge caches.

## Site tab (prospect redesign pages)

Company page → **Site**: write the design brief, see the public link (`dev.stelarlab.co/site/{company}?key=…`), preview it
(desktop/phone, sandboxed iframe), version history, change the address (old ones redirect), rotate the key, unpublish / go live. Agents build and publish the page
through MCP (`get_site`, `save_site_brief`, `publish_site`); the API serves it inside a black "Made with ♥ by Stelar" bar.

## Deploy

Vercel project `stelarlab/okane-dashboard`, connected to this repo: push to `main` → production.
Env (Production): `API_URL=https://okane-api.stelarlab.co`, `API_TOKEN`, `SESSION_SECRET`.
