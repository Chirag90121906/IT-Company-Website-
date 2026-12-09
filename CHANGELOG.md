# Changelog

## 2026-12-09

- Added static generation for 58 public routes using a Vite SSR build and a prerender script.
- Made route metadata render on the server: title, description, canonical URL, Open Graph, Twitter, and JSON-LD.
- Added per-route branded Open Graph images via `/api/og`.
- Completed sitemap, robots, llms.txt, and security.txt.
- Added security headers in `vercel.json`.
- Moved the AI assistant API to Anthropic with streaming responses.
- Added structured data, skip link, status page, cookie consent, and reduced-motion toggle.
- Added design-token, accessibility, and performance improvements.
- Expanded Command Center into AETHERON Mission Control with nine connected domains.
- Added `/mission-control` and `/opportunity` routes, navigation, search and sitemap entries.
- Added the AI Opportunity Mapper: a three-step rule-based assessment with a downloadable report and contact-form handoff. No AI model is called.
- Expanded Architecture Explorer to nine layers, including authentication, external integrations, security systems and data communication.
- Deferred non-critical client enhancements to reduce initial main-thread work.
- Fixed the duplicate `postbuild` script, removed unused `@vercel/og`, and added `sharp` as a direct dependency.
- Fixed home-thinking contrast by moving the decorative index to a pseudo-element and removing opacity from the panel entrance animation.
- Switched prerendering to `renderToPipeableStream` so lazy route components are included in the static HTML instead of rendering empty Suspense fallbacks.
- Removed hydration mismatches from the intro and theme bootstrap by starting both from a server-safe state and applying the stored preference after mount.
- Moved React 19 hoisted metadata from the root stream into `<head>` so titles, descriptions, canonical URLs and social tags are in the document head.
- Added a premium motion system: a living digital core with circuit pulses, interactive orbit modules, a scroll-built blueprint, an exploded five-layer view, a digital evolution sequence, neural connection signals, light-tracking project and article cards, animated technology icons and geometric homepage section transitions.
- Added the lazy `MotionShowcase` experience to `/experiences` and `SectionTransition` dividers to the homepage. No new dependencies were added.
- Added offscreen pausing and reduced-motion fallbacks for the new motion, and kept all scroll effects on CSS transforms, opacity and clip paths.

## Earlier

- Static generation, route metadata, OG images, security headers, Anthropic assistant, structured data, accessibility, status page, cookie consent, and reduced-motion support.
