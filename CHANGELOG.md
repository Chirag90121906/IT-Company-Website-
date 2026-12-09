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
- Replaced the portfolio photography with six new 4:3 editorial images for finance, climate, logistics, education, wellness and healthcare. Added local WebP files at 480, 800 and 1184 px, responsive `srcset` values and per-image focal points.
- Fixed portfolio image framing: `object-fit: cover`, 4:3 card media, consistent card heights, contained hover zoom and readable overlays. Updated the project rail and case-study hero to use the same media.
- Fixed two accessibility findings on the Work page: the scramble label no longer uses `aria-label` on a plain span, and project-card accessible names now include the visible category and fictional-concept text.
- Added an advanced interaction motion layer: staggered mega-menu items with a connected rail, one active navigation section, Mission Control signal travel and linked-domain highlights, blueprint assembly, Opportunity Mapper step and report reveals, Architecture Explorer trace spine, Automation Playground execution signals and failure path, Digital Twin comparison bars, progressive Lab charts, Work filter and rail motion, case-study reveal, Global Presence map arcs and footer data waves.
- Added mouse drag and dot indicators to the portfolio rail, keyboard node connection and scrollable mobile canvas to the Automation Playground, and a local SVG favicon.
- Kept all new motion on CSS transforms, opacity, clip paths and SVG, with reduced-motion fallbacks. No new runtime dependencies were added.
- Fixed the `/book` timezone hydration mismatch by starting at UTC and applying the visitor timezone after mount.

## Earlier

- Static generation, route metadata, OG images, security headers, Anthropic assistant, structured data, accessibility, status page, cookie consent, and reduced-motion support.
