# Aetheron upgrade report

## Implemented

- Static generation for 58 public routes.
- Self-referencing canonical URLs and unique metadata per route.
- Branded Open Graph images.
- Security headers and security.txt.
- Anthropic streaming assistant API.
- Structured data, accessibility improvements, status page, cookie consent, and reduced-motion toggle.
- AETHERON Mission Control with nine connected domains.
- AI Opportunity Mapper with a rule-based report, download and contact handoff.
- Architecture Explorer with nine layers and a reset control.
- Deferred non-critical client enhancements to reduce initial main-thread work.
- Switched prerendering to `renderToPipeableStream` so lazy route components are included in the static HTML.
- Removed intro and theme hydration mismatches by applying stored preferences after mount.
- Moved React 19 hoisted metadata into `<head>` so crawlers and Lighthouse see titles, descriptions, canonical URLs and social tags.

## Premium motion system

- Living digital core: circuit paths, nodes and a halo around the existing hero core. The animation pauses when the hero leaves the viewport.
- Intelligent orbit system: five interactive technology modules around the core, with hover, focus and click selection plus a live readout.
- Blueprint to reality: a scroll-linked wireframe that resolves into a built system, with a progress meter and scan line.
- Exploded view: five system layers separate and reassemble as the section scrolls.
- Digital evolution: concept, blueprint, architecture, development and intelligence, with a scroll-linked progress line and active step.
- Neural connection effect: active technology nodes pulse and their connecting lines carry a moving signal.
- Light-tracking cards: project and article cards now share the existing pointer tilt and glare treatment used by service cards.
- Cinematic section transitions: two restrained geometric dividers on the homepage draw in once when they enter the viewport.
- Animated technology icons and progressive SVG line drawing are used in the new sections. No WebGL or new dependencies were added.

## Portfolio image upgrade

- Replaced all six project images with new editorial photography that matches each industry: premium finance, clean energy, logistics, education, wellness and healthcare.
- Added local WebP files at 480, 800 and 1184 px. The 1184 px files are 39–136 KB; the full set is about 800 KB.
- Added `srcset`, `sizes`, width and height attributes, lazy loading and per-image `object-position` values.
- Changed project media to a consistent 4:3 ratio, with `object-fit: cover` and `overflow: hidden`.
- Added a contained 1.04 hover zoom, a soft image overlay, a subtle border and consistent card spacing. The project rail and case-study hero use the same media.
- The Work grid uses three columns above 1100 px, two columns from 651–1100 px and one column below 651 px.
- Fixed the Work page accessibility findings for the scramble label and project-card accessible names.

## Portfolio checks

- `npm run build` passes, including the SSR build and 58 prerendered routes.
- All 18 new image files return HTTP 200.
- No horizontal overflow at 320, 390, 768, 1024 and 1440 px.
- Desktop grid: three equal 4:3 cards per row. Laptop and tablet: two columns. Mobile: one column.
- Local `/work` Lighthouse: Performance 91, Accessibility 100, Best Practices 96, SEO 92, LCP 3.3s, CLS 0.004, TBT 0ms. The local SEO score is reduced by the preview server serving the root canonical for every route.
- Production `/work` Lighthouse: Performance 99, Accessibility 100, Best Practices 100, SEO 100, LCP 1.7s, CLS 0, TBT 0ms.
- The preview browser pauses CSS animations, so the image reveal and hover transition smoothness were not observed; final layout, image fit and computed styles were checked.

## Motion checks

- `npm run build` passes, including the SSR build and 58 prerendered routes.
- `/experiences` at 390, 768 and 1440 px: no horizontal overflow. The blueprint, exploded and evolution sections render in one column below 980 px.
- Homepage at 390 px: no horizontal overflow; the five orbit modules stay inside the viewport and the readout is hidden on small screens.
- Orbit module click updates the active state and readout. Digital Universe node selection updates the panel and applies the moving-line signal.
- Project card pointer movement writes `--glare-x` and `--glare-y` and applies the perspective tilt.
- The preview browser pauses CSS animations, so motion smoothness was not observed; final states, transforms and computed styles were checked.

## Lighthouse results

Local homepage, best of two runs:

- Performance: 95
- Accessibility: 100
- Best Practices: 96
- SEO: 100
- LCP: 2.9s
- FCP: 1.1s
- TBT: 0ms
- CLS: 0

Production homepage, mobile:

- Performance: 87
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- LCP: 3.8s
- FCP: 1.6s
- TBT: 0ms
- CLS: 0

Production homepage, desktop runs varied:

- Performance: 83–97
- LCP: 2.1s
- Accessibility, Best Practices and SEO: 100

Production `/opportunity`, mobile:

- Performance: 96–99
- LCP: 2.0s
- Accessibility, Best Practices and SEO: 100

Production homepage after the motion upgrade, mobile:

- Performance: 90
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- LCP: 3.6s
- CLS: 0
- TBT: 0ms

Production `/experiences` after the motion upgrade, mobile:

- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- LCP: 1.9s
- CLS: 0
- TBT: 0ms

## Interaction checks

- Opportunity Mapper: context, challenge and outcome steps generate a report; the download control is present.
- Mission Control: nine nodes render; selecting a node updates the detail panel.
- Architecture Explorer: nine layers render; trace and reset work.
- Automation Playground: the sample workflow completes five nodes and shows the output.
- No uncaught exceptions during the production interaction run.
- Opportunity Mapper has no horizontal overflow at 320, 390, 768 and 1440 px.

## Remaining issues

- Production mobile LCP is 3.8s, above the 2.5s target. The main contributors are server response time and font/main-thread work during the hero render.
- Production mobile Performance is 87, below the 95 target. Local Performance reached 95.
- Backend environment variables are not configured, so enquiry, newsletter, booking, admin, portal, and AI features remain unconfigured or report `not_configured`.
- No local Git remote is configured, so changes are committed locally only.
