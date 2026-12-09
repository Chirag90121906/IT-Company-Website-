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

## Advanced interaction motion (2026-12-09)

- Navigation: one active section at a time, staggered mega-menu items, a connected vertical rail, a scrollable panel for long menus, and keyboard open/close with focus return.
- Mission Control: a travelling signal on the active domain line, a target pulse, linked-domain highlights and a panel transition on selection.
- Solution Studio: blueprint layers assemble in sequence, the aside and recommended tools stagger in, and changing the project shape replays the assembly.
- Opportunity Mapper: step content transitions, the progress bar eases, and report cards and roadmap steps reveal in order.
- Architecture Explorer: an animated layer spine follows the request trace, the running layer pulses, and the detail panel transitions.
- Automation Playground: execution signals travel along active edges, active/completed/failed states are distinct, a failure path stops the run, node dragging works with scroll, and the mobile canvas scrolls horizontally.
- Digital Twin: comparison bars animate from the simulation values, and readout values transition when inputs change.
- Innovation Lab: the data chart draws progressively, points and area reveal, and the chart redraws when the metric or window changes.
- Work: filtered results transition in, the rail supports mouse drag and swipe, dot indicators jump to a project, and case-study media reveals with a clip transition.
- Global Presence: map arcs draw between the hub and demonstration locations, and active-region arcs brighten.
- Footer: a lightweight pointer-responsive data-wave layer, disabled for touch and reduced-motion users.
- Added a local SVG favicon to remove the only console 404.

## Advanced motion checks

- `npm run build` passes, including the SSR build and 58 prerendered routes.
- All 58 routes pass at 1440 px and 390 px: HTTP 200, rendered main content, no console errors and no horizontal overflow.
- Key routes pass at 768 px and 1024 px with no horizontal overflow.
- Navigation: one active section, mega-menu opens with 16 items, rail draws, ArrowDown focuses the first link, Escape closes and returns focus.
- Mission Control: selecting a domain shows the signal, target and linked nodes; the panel updates.
- Solution Studio: five blueprint layers render and the assembly animation replays when the project shape changes.
- Opportunity Mapper: the three steps complete and the report renders with priority cards.
- Architecture Explorer: trace advances the selected layer, passed layers and spine height.
- Automation Playground: a normal run completes all six nodes; failure mode marks one node as failed and stops; drag moves a node without starting a connection; keyboard Enter starts a connection.
- Digital Twin: changing demand updates handled, backlog and bar widths.
- Innovation Lab: changing the metric redraws the chart and updates the latest value.
- Work: filtering to FinTech shows one project; rail drag scrolls the track; the third dot scrolls to Relay Works.
- Global Presence: selecting Europe highlights three map arcs and updates the region panel.
- Reduced motion: route animation is 0s, text is visible, and no page overflows.
- Dark and light themes both render the navigation panel and map correctly.
- Production `/book` no longer logs a hydration error: the timezone starts at UTC and moves to the visitor timezone after mount.
- Production all 58 routes: HTTP 200, rendered main content, no console errors and no horizontal overflow.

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

Local `/work` after the advanced motion layer:

- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- LCP: 1.1s
- CLS: 0.005
- TBT: 0ms

Local homepage after the advanced motion layer:

- Performance: 94–95
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- LCP: 3.0–3.1s
- CLS: 0
- TBT: 0ms

Production `/work` after the advanced motion layer:

- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- LCP: 1.5s
- CLS: 0
- TBT: 0ms

Production homepage after the advanced motion layer:

- Performance: 90
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- LCP: 3.5s
- CLS: 0
- TBT: 0ms

Production baseline before this change: homepage Performance 88, LCP 3.7s; `/work` Performance 99, LCP 1.7s.

## Interaction checks

- Opportunity Mapper: context, challenge and outcome steps generate a report; the download control is present.
- Mission Control: nine nodes render; selecting a node updates the detail panel.
- Architecture Explorer: nine layers render; trace and reset work.
- Automation Playground: the sample workflow completes five nodes and shows the output.
- No uncaught exceptions during the production interaction run.
- Opportunity Mapper has no horizontal overflow at 320, 390, 768 and 1440 px.

## Remaining issues

- Production homepage LCP is 3.5s, above the 2.5s target. The main contributors are server response time and font/main-thread work during the hero render.
- Production homepage Performance is 90, below the 95 target. Local Performance reached 95. Production `/work` reaches 99.
- Backend environment variables are not configured, so enquiry, newsletter, booking, admin, portal, and AI features remain unconfigured or report `not_configured`.
- No local Git remote is configured, so changes are committed locally only.
