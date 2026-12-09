# Aetheron audit

Date: 2026-12-09

## Stack

- Framework: Vite + React 19 + TypeScript.
- Routing: React Router (client-side SPA).
- Styling: plain CSS files imported from `src/main.tsx`.
- Motion: CSS, GSAP, Motion, and custom components.
- Backend: Vercel Node functions in `api/`.
- Hosting: Vercel static SPA with rewrite to `index.html`.
- Package manager: npm (`package-lock.json` present).

## Routes

All route definitions are in `src/App.tsx`. Public routes include home, work, services, technology, lab, maturity, tools, roadmap, automation, proposal, experiences, command, studio, estimate, radar, book, process, industries, about, contact, careers, blog, privacy, terms, cookie policy, accessibility, disclaimer, and security. App routes also include `/portal` and `/admin`.

## Findings

- The app is a client-only SPA. Crawlers that do not execute JavaScript receive the shell from `index.html`.
- `index.html` has one canonical URL pointing to the homepage. Route metadata is updated only after JavaScript runs.
- Open Graph and Twitter tags exist, but there is no per-route OG image.
- `public/sitemap.xml` exists, but it is incomplete for newer routes such as `/tools`, `/maturity`, `/roadmap`, `/automation`, `/proposal`, `/experiences`, `/command`, `/studio`, and `/radar`.
- `public/robots.txt` exists and blocks `/admin`, `/portal`, and `/api/`.
- No `llms.txt` exists.
- A custom 404 component exists.
- Security headers are not configured in `vercel.json`.
- No `.well-known/security.txt` exists.
- The assistant API uses OpenAI. The requested provider is Anthropic and `ANTHROPIC_API_KEY`.
- Theme support exists and respects `prefers-color-scheme`.
- A skip link and full accessibility audit are not yet visible.
- Many animations exist, but reduced-motion handling needs a full audit.

## Performance baseline

- Lighthouse homepage (mobile, simulated): performance 92, LCP 3.4s, FCP 1.1s, TBT 0-20ms, CLS ~0.
- Main bundle: about 110KB.
- Images: WebP.
- No server-side rendering or static generation today.

## Assumptions

- No local Git repository exists, so Git history and branch pushes cannot be completed without repository setup.
- No backend environment variables are configured; backend features correctly report `not_configured`.
