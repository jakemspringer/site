# jakemspringer.com

Personal site. Static HTML and CSS served by Cloudflare Workers static assets. No build step.

- `public/`: everything that gets served.
- Preview locally: `npx wrangler dev`
- Deploy: `npx wrangler deploy` (or push to `main` with Workers Builds connected).

- `src/index.js`: redirects `www` to the apex, everything else is served from `public/`.

Fonts: IBM Plex Sans and Plex Mono (SIL Open Font License), loaded from jsDelivr (Fontsource 5.1.1).
