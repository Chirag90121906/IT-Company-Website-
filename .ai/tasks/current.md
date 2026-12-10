# Configure project profile

Task schema: 1
Status: ready
Owned files: .ai/project.json, .ai/manifest.json, .ai/tasks/current.md, AGENTS.md
Risk: low
Workflow: .ai/core/workflows/implementation.md
Dependencies: none

## Objective

Describe this repository so any agent can continue from files alone.

## Scope

Inventory stack, project boundaries and verified commands without executing
unknown scripts. Preserve existing instructions and resolve adoption conflicts.

## Acceptance

- Project profile names the actual stack and protected boundaries.
- Available commands have been inspected; unavailable checks are deferred.
- Next implementation task has explicit scope, acceptance and ownership.

## Evidence

No project commands or external AI clients have been verified by installation.
The installer checks distribution integrity and declared context; it does not
execute commands or prove acceptance outcomes.

## Review

Review the profile, instruction changes, linked decisions and command declarations
after configuration. Record findings and residual risks before marking complete.

## Handoff

Read the project profile, inspect the existing repository, then prepare the next
task. Do not infer authorization to commit, push, publish or deploy.

## Progress — premium navbar and global presence

Implemented the corporate navigation and interactive global presence section on
the home page, reusing the committed local world-map geometry. No dependencies
were added.

- New components: CorporateNavbar, SearchOverlay, NavigationDropdown,
  GlobalPresence, WorldMap, RegionTabs, LocationMarker, OfficeTooltip and a
  shared Brand.
- New data: `src/data/globalPresence.ts` (illustrative regions, offices, figures).
- New styles: `src/styles/navigation.css`, `src/styles/global-presence.css`.
- `src/App.tsx`: legacy header replaced by CorporateNavbar, GlobalPresence added
  after the industries preview, header-offset hash navigation.

## Verification

- `npm run build` (`tsc -b` and `vite build`) passes.
- Live dev server checks at 1440, 1366, 1280, 1024, 768 and 431 px: no
  horizontal page overflow, nav items stay inside the content edge.
- Dropdowns, language selector, search overlay (open, close, filter, keyboard
  results), mobile menu and accordions, region tabs, camera zoom, marker
  highlighting, marker tooltips, selected-office card and the `#global-presence`
  deep link were exercised.

## Risks and handoff

- The preview environment pauses CSS animations, so transition smoothness and
  reduced-motion behaviour were not observed; only final states and transforms
  were measured.
- Region, office and figure data is fictional and must remain labelled as
  illustrative.
- Tailwind, Motion and GSAP are not part of this project; styling follows the
  existing plain CSS system.

## Journey process redesign (2026-12-06)

- Replaced the cramped 7-column `journey-track` timeline with a 12-column card
  grid: four cards on the first row and three wider cards on the second
  (283 px / 383 px at 1440 px), two columns below 1080 px and one column
  below 680 px. Removed the connector line that ran through the step copy.
- Added seven generated engineering photographs
  (`public/images/journey-01…07.jpg`, 4:3) mapped to the journey stages via
  `journeyImages` in `src/data/siteContent.ts`; each card shows the image,
  a stage badge, the stage label, title and copy.
- New motion: staggered card rise, image zoom, diagonal sheen sweep, badge
  glow, hero aura drift, button shine, shimmering heading accent, panel beam.
  Card animation fills `backwards` so hover lift still works, and cards are
  visible without JS so content never depends on the reveal observer.
- `npm run build` passes; cards measured at 283/383 px with 2-line copy and
  all seven images loading; no horizontal overflow at 1440 px.

## Industries imagery, search visibility and type scale (2026-12-06)

### Delivered
- Generated 8 custom 3:2 engineering photos (`public/images/industry-finance|healthcare|education|retail|manufacturing|logistics|realestate|media.jpg`) and listed them as `industryImages` (image + alt + label) in `src/data/siteContent.ts`.
- Home `IndustriesPreview`: chips became image cards (media panel, glyph, title, mono label, arrow) at 4 columns.
- `IndustriesPage`: each section now leads with an `industry-media` photo panel (index chip, glyph) instead of the bare giant symbol.
- Search: navbar trigger is now a bordered "Search /" box (icon-only at <=1040px); overlay field is a highlighted bordered box with mint glow; overlay rebuilt into labelled filter chips with live counts, grouped result blocks (2-column cards, 16px titles, 13px notes, query matches highlighted) and a scrolling body; blog page search is a bordered, focus-glowing input.
- Typography: every `font-size`/`font` px value below 24px across `style.css` and `navigation.css` scaled up (~+1.5-1.8px); headings/display sizes untouched.

### Verified (live DOM, 1440x1000 and 390x844)
- `npm run build` exit 0 (only the pre-existing >500 kB chunk warning).
- 8 home industry cards, 285px (1440) / 343px (390), all images 1248px wide loaded; no horizontal overflow.
- Overlay: 1080px panel, 1014px highlighted field (focused mint border), filters "All 32 / Capabilities 10 / Concept work 6 / Journal 6 / Sample roles 4 / Company 6", grouped blocks, 2x503px cards; query "cloud" -> 2 results with highlighted matches; mobile 367px panel, single column, no overflow.
- Industries page: 8 sections, media 358x330 at 1440 and 343x229 full width at 390, no overflow.
- Journey cards still 283/383px with two-line copy (14px), none clipped; nav 16px, paragraphs 14.5px.

### Risks / not verified
- No hover states, keyboard traversal or animations were observed interactively (background preview tab pauses animation/IO); checks were DOM measurements plus screenshots.

## Premium corporate footer panel (2026-12-06)

### Delivered
- New reusable `src/components/SiteFooter.tsx`: full-width pure-black footer with a
  three-column desktop layout — white Aetheron branding on the left, copyright plus
  legal navigation in the centre, five social icons on the right.
- `src/data/footerLinks.ts` keeps legal destinations and social destinations in
  separate data structures; social profiles are explicitly labelled placeholders
  (`example.com/aetheron/...`, `target=_blank`, `rel=noreferrer noopener`).
- Legal links: Privacy and Terms reuse the existing `LegalPage`; Cookie Policy,
  Accessibility Statement, Disclaimer and Security Policy route to a new
  `LegalDocumentPage` backed by `src/data/legalDocuments.ts` (new `/cookie-policy`,
  `/accessibility`, `/disclaimer`, `/security` routes plus SEO titles).
- “Customize Cookies” opens a functional cookie preferences dialog
  (`role=dialog`, `aria-modal`, labelled/described, focus moved to close,
  Tab trap, Escape to close, focus returned to the trigger, toggle switches
  with `aria-pressed`, save/reject, saved to local storage only).
- `src/styles/footer.css`: black band, muted white legal text (14 px desktop,
  14.5 px copyright), mint hover accent on links and social icons, 40 px icon
  buttons (44 px on mobile), visible focus outlines, reduced-motion overrides.
- Footer now renders once in the `App` layout after `main`; the old inline
  `Footer` (newsletter band and its 16 usages) was removed so every page shares
  one footer and no page duplicates it.
- Responsive: desktop 3 columns, <=1024 px brand/social row with legal centred
  beneath, <=720 px single centred stack.

### Verified (live dev server)
- `npm run build` exit 0 (only the pre-existing >500 kB chunk warning).
- Desktop 1440x1000: 3 columns (311/560/311), black background rgb(0,0,0), 191 px
  tall, legal links wrap 4 + 3, 14 px links / 14.5 px copyright, 17 px icons in
  40 px targets, no horizontal overflow.
- Tablet 900x1000: brand left, social right, legal centred on the second row,
  261 px tall, no overflow, copyright centred on the page axis.
- Mobile 390x844: single centred stack (brand, © + links, 44 px social targets),
  356 px tall, no overflow.
- All six legal links navigate (`/privacy`, `/cookie-policy`, `/accessibility`,
  `/disclaimer`, `/security`, `/terms`); each page shows one footer and the
  expected title and heading.
- Footer appears exactly once on 12 routes (home, services, industries, work,
  about, contact, careers, blog, technology, process, privacy, 404); zero legacy
  `.footer` elements remain.
- Dialog: focus starts on Close, Tab stays trapped, Escape (dispatched keyboard
  event) closes and returns focus to the trigger, toggles + Save persist
  `{"analytics":true,...}` to local storage and reopening reflects it; panel
  480 px desktop / 342 px mobile and fits the mobile viewport.

### Risks / not verified
- Hover colour/lift transitions were not observed in motion (CSS only); the
  preview tab pauses animations.
- Real hardware Escape key did not reach the page through the browser panel
  (synthetic keydown closed it and the handler is a window keydown listener).
- `style.css` still contains the now-unused legacy `.footer-*` rules; they no
  longer match any markup.
- Social links intentionally point to placeholder `example.com` destinations.

## Cinematic animation upgrade

- Added GSAP/ScrollTrigger scroll storytelling, word-by-word hero/PageHero
  reveals, impact counters, editorial carousel (Motion), recognition cards,
  tech ribbon/tooltips, map camera/staggered markers, news ticker, careers
  showcase, featured project spotlight, FAQ animation and micro-interactions.
- New components under `src/components`; styles in `src/styles/cinematic.css`.
- Generated editorial/careers imagery in `public/images`.
- Verified on the dev server: counters, carousel controls/dots, ticker loop,
  recognition expand/collapse, careers CTA, tech tabs/tooltips, map reveal and
  region zoom, FAQ ARIA state; no horizontal overflow at 1440/900/390.
- Hero regression fixed: `.word` spans are `inline` inside the hero so glyphs
  sit on the original baselines (h1 top 313, line tops 277/401 at 142 px);
  removed the extra `.hero-glow` layer that tinted the original palette.
- `npm run build` passes; main bundle 603 kB with gsap/ScrollTrigger/carousel
  split into lazy chunks.

### Risks / not verified
- Preview tab is backgrounded, so rAF/IntersectionObserver-driven motion
  (counters finishing, autoplay, hover states, smoothness) could not be
  observed; layout, DOM, computed positions and screenshots were checked.
- Mobile hero keeps the original tight line-height (0.87), so descenders sit
  close to the second line, unchanged from the pre-upgrade design.

## Premium interaction, theme and image-zoom upgrade (2026-12-06)

### Delivered
- **Theme:** `src/theme.tsx` ThemeProvider (localStorage `aetheron-theme`, system
  fallback, cross-tab + OS listeners, meta theme-color), pre-paint bootstrap in
  `index.html`, `ThemeToggle` in the desktop nav and mobile menu, and
  `src/styles/theme.css` tokens/overrides for every existing section, form,
  map, footer, cookie panel and careers band. Light palette: `#F7F9FC` page,
  `#FFFFFF` surface, `#111827` text, `#5B6472` secondary, `#E5E7EB` borders,
  `#168B63` accent, `#4778D0` secondary accent.
- **Image zoom:** `src/styles/media.css` `.media-zoom` / `.media-zoom-subtle`
  (1.06x / 1.05x, 550 ms, overflow hidden, independent `scale` property so it
  composes with GSAP parallax transforms, touch press state, reduced-motion
  disable). Applied to work art, journey/industry media, about art, feature
  carousel, careers showcase and project rail.
- **Micro-interactions:** magnetic CTA/nav buttons, cursor aura scoped to
  `[data-spotlight]` sections (pointer-fine only), 3D tilt + moving glare on
  bento service cards, scramble labels, rolling statistics, scroll progress
  line, circular back-to-top ring.
- **New sections/components:** `TechNetwork` (six interactive disciplines,
  animated SVG links, info panel, particles, floating orbit, rolling stats
  38/480+/120+), `ProjectRail` (six cards, native horizontal scroll + arrows +
  progress + GSAP scroll drift), `TestimonialCarousel` (3 fictional samples,
  arrows, dots, autoplay pause on hover/focus/off-screen, reduced-motion safe),
  `ScrambleText`, `RollingNumber`, `ScrollChrome` circular ring, process
  timeline scroll line and sequential node stagger.
- **Styles:** `src/styles/advanced.css`, with responsive and reduced-motion
  rules for every new interaction and light-theme variants.
- No dependencies added; GSAP/ScrollTrigger and Motion were already present.

### Layout fixes found during verification
- `.hero > *` had overridden `.hero-visual` absolute positioning, collapsing
  the mobile orbit to 125 px and clipping it. Scoped the rule to
  `.hero > *:not(.hero-visual)` and restored absolute positioning.
- Mobile hero line-height raised to 1.1 so descenders no longer touch the
  second line; light-theme mobile orbit opacity reduced to 0.48.
- Mobile tech-network pills repositioned inside the stage (no clipping) and
  the mobile theme toggle is a 44 px labelled row.

### Verified (dev server + production build)
- `npm run build` exit 0 (tsc + vite); only the pre-existing >500 kB chunk
  warning (main 621 kB / 198 kB gzip; GSAP/ScrollTrigger/carousel split).
- Light-theme contrast audit: 0 flags on home, about, services, industries,
  careers, technology, work, case study, service detail, article and job pages
  (previous dark-section flags patched).
- Theme persistence: light and dark survive reload with pre-paint
  `data-theme`, correct body background and `theme-color`; cross-tab storage
  sync works; system fallback follows the media query.
- Back-to-top ring, scroll progress, project rail (6 cards, arrow/scroll
  movement, progress), tech network (6 nodes, panel, orbit, rolling numbers
  resolve to 38/480/120), process timeline scroll line (scaleY advances with
  scroll), testimonial carousel (3 controls, 3 dots, sample disclaimer,
  reduced-motion pause label), and horizontal rail all measured in the DOM.
- Mobile 390 px: no horizontal page overflow on home, technology, work or
  testimonial; hero orbit contained; all six network pills fully inside the
  stage; 320 px rail cards scroll horizontally; 343 px quote, 42-44 px controls.
- No console errors or failed requests in either preview tab.

### Risks / not verified
- The preview tab is backgrounded, so rAF/IntersectionObserver-driven motion
  (spotlight tracking, magnetic pull, tilt, autoplay, scramble timing, smooth
  scrolling) was not observed live; only final DOM/computed states, static
  screenshots and forced-state measurements were possible.
- Type/touch verification used viewport measurements, not a physical device.
- Careers showcase remains deliberately dark in both themes for image contrast.

### Final layout polish after responsive review
- Compacted the >=1281 px navbar (20/12/10 px gaps, 14 px labels, no
  wrapping) so all six sections, the theme toggle, search, language,
  Contact Us and CTA fit on one line at 1440 px; the optional Investors item
  still collapses below 1400 px as before.
- Rechecked 1440, 1280 and 820 px: one-line nav labels, burger below 980,
  theme toggle and search visible, no page overflow. Progress bar (35% at
  5000 px), back-to-top reveal, ring offset and theme toggle state verified by
  dispatching scroll after the paused tab failed to deliver scroll events.

### Mobile responsiveness QA pass (320/360/375/390/414/430 px)
- Reworked the <=650 px hero into a stacked composition: copy first, then a
  centred 74vw (max 300 px) orbital graphic in normal flow, so the orbit no
  longer sits behind the heading or CTAs. Desktop/tablet absolute layout is
  untouched. Hid one decorative ring and orb on mobile, reduced node-line
  opacity, kept the atom core at 116 px, and scaled the headline with
  clamp(50px, 14.4vw, 76px).
- Fixed the 320 px header overflow (brand 14 px, 27 px symbol, 32 px tool
  buttons, 14 px bar padding) so search/theme/burger end at 306 px inside the
  320 px viewport.
- Fixed 320 px career page overflow caused by intrinsic form widths: mobile
  grids use minmax(0,1fr), form controls are width:100%/min-width:0, role rows
  shrink, and the tech-network visual uses the grid column width instead of
  aspect-ratio + min-height (it was 314 px inside a 282 px column).
- Touch targets: filter chips, tech tabs, region tabs, rail/dot controls, role
  links and back links are >=44 px; map zoom/world controls are 44 px; hero
  text link is 44 px. Hero actions keep one row down to 360 px.
- Mobile menu: verified open/close, scroll lock, Escape close with focus
  returned to the burger, section expansion, 44 px links, 317 px inner width at
  360 px, and auto-close + route change on link selection.
- Re-audited all routes at 320/375/390/430: document scrollWidth equals the
  viewport (no horizontal page scroll); only intentional horizontal rails
  (project rail, region tabs, filter chips, marquees) scroll inside their own
  containers. No clipped visible headings. Contact/careers inputs are 282 px
  inside 320 px; footer spans the viewport.
- Desktop recheck at 1024/1280/1440: desktop nav visible, all six sections on
  one line at 1440, no header overflow, hero visual still absolute at 650 px
  and the h1 still 142 px at 1440.
- `npm run build` exit 0 after the final CSS edits (existing chunk-size
  warning only).
- Not verified: live motion/smoothness (preview tab backgrounded) and
  prefers-reduced-motion emulation; the existing reduced-motion CSS blocks
  were left in place and the new rules are static layout/touch changes only.

### Premium platform additions (Innovation Lab, stack, estimator, assistant)
- Added `/lab` with four browser-only interactive demos: a clickable
  four-layer neural network with signal animation; a sample-data dashboard with
  metric switching and a visible-window slider; a five-stage automation runner;
  and a request-architecture explorer. Every demo is labelled illustrative.
- Added `/technology` StackExplorer: nine disciplines, per-tool use notes,
  category use cases, a selectable shortlist and clipboard export. Data lives
  in `src/data/stack.ts`. The home-page compact TechShowcase is unchanged.
- Added `/estimate`: a validated five-step estimator with deterministic range,
  duration, breakdown, session draft, copy/download/email brief actions and an
  explicit "not a quotation" notice. Rules live in `src/data/estimator.ts`.
- Added stage activities and deliverables to `/process` via `journeyDetails`.
- Added the Aetheron Guide floating assistant on every page, with quick
  prompts, typing/loading state, error + contact fallback, focus return and
  mobile/light-theme layouts.
- Added `api/assistant.js` (Vercel function) with same-origin check, payload
  validation, size limits, best-effort rate limiting, server-only API key and
  generic errors. It returns 503 when unconfigured; no key is in the client.
- Added `.env.example`, `docs/premium-transformation.md`, and `/lab` +
  `/estimate` to the sitemap and route SEO.
- Verified in browser: 9 stack categories, shortlist copy, all 4 lab demos,
  estimator validation + calculation ($65k–$144k for website/advanced/design +
  dashboards/standard), process deliverables, assistant open/close/send error
  path, navigation dropdown and mobile menu links, 320/390/1440 layouts with
  no page overflow, light theme colours and zero console errors after fixes.
- `npm run build` exit 0; `node --check api/assistant.js` passes. Main bundle
  is now ~666 kB (212 kB gzip); existing chunk warning only.
- Not implemented (no backend/credentials): persistent inquiries, emails,
  database, bookings, client portal/auth, admin, uploads, calendar. The
  assistant is not operational until OPENAI_API_KEY is configured and the
  endpoint is tested on a Vercel preview; dev requests to /api/assistant 404.

### Completion pass: radar, category filters, booking, portal, inquiries (2026-12-07)
- Added `/radar` (`data/radar.ts`, `components/TechnologyRadar.tsx`,
  `styles/platform.css`): eight editorial domains, Adopt/Trial/Assess/Hold
  badges, three items each, related-article links, legend, disclaimer.
- Case studies now carry a `categories` array; `/work` filters the requested
  eight categories (AI, FinTech, Web, Mobile, Data, Enterprise, Automation,
  Cloud). Counts: AI 2, Web 2, Cloud 2, others 1 each.
- Added `/book` with timezone-aware example slots, date selection, validation,
  duplicate-slot handling and honest 503 state; `api/booking.js` validates
  server-side, stores in Supabase and optionally emails via Resend.
- Added `/portal` with server-side Supabase Auth (no client password storage),
  HttpOnly cookie session, per-user project/milestone/document reads and an
  admin-role RLS policy; `api/portal/login.js` never trusts a client user id.
- Added `api/inquiry.js`; contact and estimator "Send brief" now use it, showing
  a clear "nothing was sent" state when unconfigured.
- Added `supabase/schema.sql` (projects, milestones, documents, bookings,
  inquiries, jobs, applications, constraints, indexes, RLS) and updated
  `.env.example` + `docs/premium-transformation.md`.
- Fixed `vercel.json` to exclude `/api/*` from the SPA rewrite; without this the
  new endpoints would have received index.html in production.
- Added nav, search, sitemap and SEO entries for `/radar`, `/book`, `/portal`.

#### Verification
- `npm run build` exit 0; all three API files pass `node --check`; local handler
  invocation returns `503 not_configured` for booking, inquiry and portal with no
  environment, proving no fake success path.
- Browser: radar tabs update title/items/related; work filters produce expected
  counts; booking changes timezone labels, rejects missing slot, accepts a slot
  and shows the unconfigured message; contact and estimator show the
  unconfigured notice after POST; portal shows the setup panel. 320/390 layouts
  have document scrollWidth equal to viewport; 44px mobile links; light theme
  checked on radar, booking and portal. No console errors beyond the intentional
  404s from the absent Vite API functions.

#### Still blocked / not implemented
- No Supabase/OpenAI/Resend credentials were provided, so no live auth, booking
  write, project read or email was executed.
- Admin UI/API, resume upload and application persistence, calendar sync, 3D
  globe and DB-managed content remain unimplemented and are documented.

### Completion pass 3: applications, admin, calendar (2026-12-07)
- Careers pages now use `ApplicationForm` → `api/apply.js`: server validation,
  rate limiting, same-origin check, optional PDF/DOC/DOCX resume up to 2.5 MB
  uploaded to the private `resumes` Supabase bucket, `applications` row with
  role label, optional Resend notification, honest 503 unconfigured notice.
- Added `/admin` + `AdminConsole` with password gate, tabs for enquiries,
  bookings and applications, booking confirm/cancel, 10-minute signed resume
  URLs, `noindex` and `robots.txt` disallow. APIs: `api/admin/login.js`
  (HMAC HttpOnly cookie, constant-time password compare) and
  `api/admin/data.js` (session signature required, service-role reads,
  validated booking status updates).
- Booking success now offers a signed `.ics` download
  (`api/booking/calendar.js`); tokens are HMAC-signed with expiry, cancelled
  bookings return 410.
- `supabase/schema.sql` adds `applications.role` and creates the private
  `resumes`/`documents` buckets; `.env.example` documents ADMIN_PASSWORD,
  ADMIN_SESSION_SECRET and CALENDAR_TOKEN_SECRET.
- Verified: `npm run build` exit 0; `node --check` on all changed API files;
  handler smoke tests (admin login get/401/200+cookie, admin data 503,
  apply 503, calendar 403 bad token, calendar 200 with correct
  text/calendar ICS); browser checks of `/admin` unconfigured state and the
  careers submission notice; 320px scrollWidth 320 on both pages.
- Still unexecuted: real Supabase writes, resume upload, admin reads against a
  live project, Resend delivery. No credentials were provided. Two-way Google/
  Outlook calendar API sync is not implemented; the .ics file is the supported
  one-way path.

## Progress — premium interaction pass (December 2026)

Closed the remaining gaps in the 20-point premium brief without changing existing
branding, routes, dependencies or backend behaviour.

- Desktop-only glowing cursor (dot + lagging ring) with interactive hover, text
  field and press states; hidden for coarse pointers and reduced motion.
- Copy-email button on the contact page with clipboard fallback and live
  confirmation.
- Interactive 404 with pointer-reactive orbital artwork, working client-side
  page search, popular-page shortcuts and a back action.
- Perspective tilt added to journey, industry-chip and feature media alongside
  the existing hover zoom.
- Two-row pause-on-hover technology name carousel on the technology page,
  clearly labelled as tools, not client logos.
- Footer telemetry strip with technical labels plus grid and orbit detailing;
  light-mode counterparts included.

## Verification

- `npm run build` exits 0 (existing >500 kB chunk warning unchanged).
- Browser checks: technology page renders both carousel rows without horizontal
  overflow at 320 px; custom cursor and tilt respond to pointer events; 404
  search filters and submits to `/careers`; copy-email shows “Copied”; footer
  telemetry renders; reduced-motion CSS disables the carousel, tilt and cursor.
- Existing features (preloader, scroll progress, back-to-top, FAQ, counters,
  nav hover, page transitions, mobile layout) were preserved and left intact.

## Progress — architecture explorer and case-study imagery

Continued the premium transformation by addressing the remaining brief gaps
without altering existing routes, branding or backend behaviour.

- New `ArchitectureExplorer` on `/technology`: five clickable layers
  (Frontend → API → Backend → Database → Cloud), responsibilities, typical
  tools, per-layer guardrails and a user-initiated request trace.
- Case-study heroes now use the project’s existing industry photography beneath
  the symbolic overlay instead of a flat gradient only.
- Relabelled the case-study implementation block explicitly and kept all
  outcome copy labelled as illustrative.
- Fixed a real mobile overflow bug: the legacy `aspect-ratio` rule forced case
  study heroes to 354 px inside a 320 px viewport.

## Verification

- `npm run build` exits 0.
- Browser checks at 320, 360, 375, 390, 414 and 430 px: no horizontal overflow
  on `/technology` or `/work/:slug`; architecture layer clicks and trace update
  the detail panel; light-theme architecture styling uses white/off-white
  surfaces with readable contrast.
- Existing stack explorer, marquee, radar, Lab and forms were left intact.

## Follow-up — FinTech capability

- Added `FinTech Solutions` as the eleventh service, with its own detail page,
  contact-select option, search entry and navigation listing.
- Updated capability counts in the homepage services preview, services hero and
  navigation description from ten to eleven.
- Rebalanced the responsive bento: desktop ends on a clean three-card row;
  mobile pairs the final two cards without overflow at 320 px.

## Progress — ecosystem experiences (December 2026)

Added two routes and two Lab simulations without changing branding, routes,
dependencies or backend behaviour.

- `/command`: Digital Universe (six connected domains with capabilities, tools,
  related concept and Lab experiment) plus a Command Center catalogue console
  built from real site content, with group tabs, filtering and an inspect panel.
- `/studio`: Solution Studio — transparent three-rule diagnoser, configurator
  and blueprint generator (six project architectures, guardrails, delivery path)
  driven by `src/data/solutions.ts`.
- `/lab`: Digital Twin (demand, automation and capacity model) and FinTech
  payment authorisation simulation; both explicitly labelled simulations.
- Navigation dropdown, search index, SEO titles and Lab intro copy updated.
- New styles in `experiences.css` and `simulations.css`, including light theme,
  320 px responsive layouts and reduced-motion counterparts.

## Verification

- `npm run build` exits 0 (existing >500 kB chunk warning unchanged).
- `/command`, `/studio` and `/lab` return 200 from the dev server.
- Browser checks: universe selection, console tabs/filter/readout, diagnoser
  scoring, configuration, blueprint layer expansion, delivery path, twin
  sliders and payment toggles all update as intended.
- No horizontal overflow at 320 px or 1440 px; totals and blueprint grids
  reflow; orbit nodes remain inside the constellation at desktop.
- Light theme checked on Command Center and Studio surfaces.

## Risks and handoff

- Recommendations and simulations are illustrative and labelled; they must not
  be presented as live metrics, forecasts or professional advice.
- Backend credentials are still absent, so form, email, portal and admin paths
  remain unverified (unchanged from earlier passes).
- Route-level code splitting remains the next performance step for the existing
  bundle-size warning.

## Progress — cinematic homepage (December 2026)

Upgraded the opening experience without changing branding, routes or content.

- `CinematicIntro`: one-per-session, skippable 1.7s logo sequence with orbit
  rings, particle field, letter-by-letter wordmark, tagline and curtain exit.
  Hero entrance is paused underneath so the hand-off reads as one shot.
- New `HeroExperience`: preserves the original orbital SVG, rings, orbs and core;
  adds depth planes, shards, a halo, animated technical traces, pointer parallax,
  clearer value copy and service signals. Pointer values are CSS variables, so
  moving the mouse does not re-render React.
- Three working hero CTAs: Explore our services (smooth scroll to the capabilities
  section), View our work (/work) and Let’s talk (/contact), all magnetic on
  desktop with animated arrows.
- `SectionRail`: desktop active-section indicator for Overview, About,
  Capabilities, Work, Approach and Contact.
- Section kicker accent, off-screen animation pausing, tablet stacked hero,
  phone-specific particle/shard reductions, 50px tap targets, light-theme
  counterparts and reduced-motion fallbacks.
- Fixed a legacy `.hero > *` positioning rule that pushed the new atmosphere
  layers into the flex flow and displaced the headline.

## Verification

- `npm run build` exits 0 (existing chunk-size warning only).
- Intro runs once, sets the session flag, and is skipped on reduced motion.
- CTA handler scrolls to `#capabilities`; /work and /contact links resolve;
  route checks for services, work, technology, contact and home pass.
- Section rail updates to Work after scrolling.
- 320, 360, 375, 390, 414, 430, 768, 1024, 1200 and 1440 px: no horizontal
  overflow, no copy/art overlap at tablet widths, 50px mobile CTAs.
- Light and dark token contrast checked; console has no errors.

## Risks and handoff

- No local Git repository or remote exists, so commit/push could not be done
  locally; deployment requires the user’s repository URL or a Vercel session.
- Backend credentials remain absent; forms, email, portal and admin paths are
  unchanged and unverified.

## Progress — homepage content architecture and functional audit

Reworked the homepage so it introduces the company rather than repeating the
internal pages.

- Removed the homepage copies of the service list, technology explorer, work
  grid, industries, process, journal, FAQ, testimonial, client marquee and
  impact statistics. Those subjects now live only on their dedicated pages.
- Added original homepage sections: brand premise, four-part thinking model,
  selected capabilities, three compact concept previews, one Lab experiment,
  a distinct "why Aetheron" argument and a closing invitation.
- Moved Global Presence from Home to About and repointed both navigation
  entries to `/about#global-presence`; removed the process preview from About.
- Added an interactive project brief builder on `/studio`. It generates a
  structured summary in the browser and carries it into the contact form.
- Contact form now captures company, includes a hidden honeypot and handles
  429 responses. The inquiry API rejects filled honeypots.
- Canonical URLs, Open Graph URL, sitemap and robots now use the deployed
  production origin. Added Studio/Command Centre/legal routes to the sitemap.
- Fixed the philosophy strip auto-placement bug, moved the Lab kicker to full
  width, made the section rail a body portal and stopped its labels colliding
  with content.
- Heading comparison across Home, About, Services, Work, Technology, Lab,
  Journal, Process, Industries and Contact found no repeated headings.

### Verified
- `npm run build` exits 0 (pre-existing chunk-size warning only).
- Home sections render in the intended order; no old duplicated sections.
- Studio selections produce a brief and prefill the contact description.
- New links resolve; capability link reaches the service page; About anchor
  lands below the fixed header.
- 320, 375, 768 and 1440 px: no horizontal overflow; work cards collapse to
  two columns at tablet and one on phones; rail is hidden below desktop.
- Light and dark token contrast checked; new section text inherits correctly.

### Still blocked by credentials / external setup
- Vercel production has no environment variables, so Supabase, Resend,
  OpenAI, admin auth, booking, portal and resume storage remain unconfigured.
- No newsletter endpoint, inquiry attachments, content tables for projects or
  articles, or role-based admin model exist yet; these need the database and
  email provider chosen and provisioned before they can be built honestly.
- No Git repository or remote exists and Vercel reports Git not connected;
  deployment remains CLI-based.

## Progress — homepage hero and navigation layout refinement

Replaced the overlapping absolute hero with an explicit two-column desktop
grid. The copy column is 1.15fr and the orbit column 0.85fr, with a 36–52px
gap; the orbit is now a relative grid item instead of an absolute 46vw block.

- Reduced the desktop headline from `clamp(72px,10vw,142px)` to
  `clamp(84px,7.5vw,108px)` with 0.94 line-height and -0.072em tracking.
  Tablet is `clamp(58px,8.8vw,90px)` and mobile is
  `clamp(50px,14vw,74px)`.
- Normalised copy spacing: 28px eyebrow-to-headline, 24px headline-to-lede,
  26px lede-to-actions, 20px actions-to-tags. Lede is capped at 440px.
- Moved `SYSTEM 01` / `IDEAS IN MOTION` to the orbit's top-right and
  `FIG. 01` to its bottom-left on desktop, with a subtle backdrop for
  legibility. Both labels are hidden below 650px; the index is hidden below
  900px.
- Reduced particles from 14 to 10, lowered particle opacity to 0.4 (0.34 for
  depth particles), and reduced the trace layer from 0.6 to 0.4.
- Navbar: full menu now starts at 1201px instead of 981px, because the 501px
  menu did not fit a 442px slot at 1101px. The compact menu keeps all items.
  Above 1401px the nav uses 26px bar gaps, 16px menu gaps, a 148px search
  trigger and 36px icon targets. The CTA stays hidden through 1400px.

### Verified
- `npm run build` exits 0; CSS `index-BZVPC9f4.css`, JS `index-Bz9t840I.js`.
- Local geometry at 320, 360, 375, 390, 414, 430, 768, 1024, 1101, 1201,
  1280 and 1440px: no horizontal overflow; copy/orbit gap 44–60px on desktop;
  30px above the stacked orbit on tablet/mobile.
- Compact menu opens (29 links, close button, aria-expanded=true) and the
  desktop "What We Do" dropdown opens with 9 links.
- Production deploy succeeded and the alias serves the new asset hashes.
  Live 1440px geometry matches local: copy right 786, orbit left 846.

### Deployment
- Production: https://project1-gamma-topaz.vercel.app/
- Deployment: https://project1-q15cxk69n-bhanushalichirag02-1848.vercel.app
- Vercel project `project1` (`prj_tN8dTvBKOFYe7r8UXIdxiEF3uaYC`), CLI deploy.
- No environment variables were read, added or overwritten.

### Pending / blocked
- No local `.git` directory or remote; no commit or GitHub push is possible.
  Vercel remains CLI-deployed rather than GitHub-integrated.
- The separate interactive 3D ecosystem / computer-vision overlay brief is
  still not implemented; this pass deliberately preserved the existing
  orbital hero and focused on composition. Do not describe it as complete.
- Production still has zero env vars, so inquiry email, Supabase, OpenAI,
  admin, booking and portal features remain unconfigured.

## Progress — advanced transformation pass (2026-12-09)

Implemented and deployed:
- BrandMorph signature identity section on the homepage.
- DigitalUniverse nine-node interactive capability network on /technology, with related service links.
- DigitalMaturityAssessment at /maturity.
- AIProductRoadmap at /roadmap.
- AutomationPlayground at /automation.
- ProposalGenerator at /proposal.
- ServiceRecommendation on /services.
- Interactive FAQ search and category filters.
- Newsletter endpoint and footer subscription form.
- CSS for new tools and responsive layouts.

Verification:
- npm run build passed.
- Desktop and mobile Chrome CDP audits for new routes: no horizontal overflow and no console errors/warnings.
- Production deployed to https://project1-gamma-topaz.vercel.app/ and important routes verified.

Risks and remaining:
- No local Git repository or remote; commit/push is not possible.
- Backend environment variables are absent; newsletter, inquiry, booking, admin, portal and AI endpoints remain unconfigured and report not_configured honestly.
- Some requested visual effects and business features are represented by functional demonstrations rather than full production integrations.

## Progress — performance optimization pass (2026-12-09)

Implemented:
- Converted all 20 public JPEG images to WebP (~1.6MB to ~0.87MB) and updated references.
- Added loading/decoding attributes to content images.
- Moved Google Fonts stylesheet out of render-blocking CSS into preconnected HTML with swap.
- Lazy-loaded additional heavy components and extracted ContactPage/Faq to a separate chunk.
- Added Vite vendor chunks; main bundle reduced from 643KB to 110KB.
- Added long-cache headers for /assets, /images and WebP files in vercel.json.
- Reduced hero intro timing and hero word animation duration.
- Added reduced-motion CSS fallback.

Verification:
- npm run build passed.
- Desktop and mobile CDP audits passed for 16 routes: no overflow and no console errors/warnings.
- Lighthouse homepage performance improved from 66 to 91.
- Total blocking time improved from 1,190ms to 20ms.
- CLS stayed near 0.
- LCP remained 3.4s in simulated throttling; hero animation and JavaScript execution remain the main delay.
- Production deployed to https://project1-gamma-topaz.vercel.app/.

Remaining:
- Further LCP work would require deeper render-path optimization or removing the intro animation.
- Backend environment variables remain absent.

## Progress — Mission Control, Opportunity Mapper and performance pass (2026-12-09)

Implemented:
- Expanded Command Center into AETHERON Mission Control with nine connected domains
  (AI, ML, FinTech, Cloud, Software, Data, Automation, Security, Transformation).
- Added `/mission-control` alias and updated navigation, search, sitemap and SEO.
- Added `/opportunity` AI Opportunity Mapper: three-step rule-based assessment,
  priority opportunities, capabilities, technologies, roadmap, downloadable report
  and contact-form handoff. No AI model is called.
- Expanded Architecture Explorer from five to nine layers, adding authentication,
  external integrations, security systems and data communication, plus a reset control.
- Deferred non-critical client enhancements (motion layer, micro-interactions,
  assistant, terminal, BrandMorph, SectionRail) to reduce initial main-thread work.
- Fixed the duplicate `postbuild` script, removed unused `@vercel/og`, added direct
  `sharp` dependency for the OG image endpoint.
- Fixed home-thinking contrast by moving the decorative index to a pseudo-element
  and removing opacity from the panel entrance animation.
- Switched prerendering to `renderToPipeableStream` so lazy route components are
  included in the static HTML instead of empty Suspense fallbacks.

Verification:
- `npm run build` passes; 58 routes prerendered with full lazy-route content.
- Local Lighthouse homepage: Performance 95, Accessibility 100, Best Practices 96,
  SEO 100; LCP 2.9s, FCP 1.1s, TBT 0ms, CLS 0 (best of two runs; the other run
  scored 93 with the same LCP).
- Production mobile homepage: Performance 87, Accessibility 100, Best Practices
  100, SEO 100; LCP 3.8s, FCP 1.6s, TBT 0ms, CLS 0.
- Production desktop homepage runs varied from Performance 83 to 97; LCP 2.1s.
- Production `/opportunity` mobile: Performance 96–99, LCP 2.0s, Accessibility,
  Best Practices and SEO 100.
- CDP production interaction checks: Opportunity Mapper report generated, Mission
  Control shows nine nodes and updates the panel, Architecture Explorer shows nine
  layers and trace/reset work, Automation Playground completes five nodes. No
  uncaught exceptions.
- Opportunity Mapper has no horizontal overflow at 320, 390, 768 and 1440 px.
- Production deployment: https://project1-gamma-topaz.vercel.app/

Risks and handoff:
- LCP remains 2.9s in simulated mobile throttling, above the 2.5s target.
- Backend environment variables remain absent; forms, portal, admin, booking and
  assistant endpoints still report `not_configured`.
- No GitHub remote is configured; commit is local only and deployment is CLI-based.

## Premium motion system (2026-12-09)

Implemented:
- Added `MotionShowcase` with three scroll-linked experiences on `/experiences`:
  blueprint-to-reality, exploded five-layer view and digital evolution sequence.
- Added a living digital core with circuit pulses and five interactive orbit modules
  to the homepage hero. Hover, focus and click update the active module and readout.
- Added neural connection signals to active technology nodes and lines.
- Extended the existing pointer tilt and glare to project and article cards.
- Added two geometric `SectionTransition` dividers between homepage sections.
- Added animated technology icons, progressive SVG line drawing and reduced-motion
  and offscreen-pause fallbacks. No new dependencies or WebGL were added.

Verification:
- `npm run build` passes; 58 routes prerendered.
- `/experiences` has no horizontal overflow at 390, 768 and 1440 px.
- Homepage has no horizontal overflow at 390 px; orbit modules stay inside the viewport.
- Orbit click, Digital Universe node selection, neural line animation and project-card
  glare/tilt were checked in the local preview.
- The preview browser pauses CSS animations, so motion smoothness was not observed;
  final states and computed styles were checked.
- Production mobile Lighthouse: homepage Performance 90, LCP 3.6s, CLS 0,
  TBT 0ms; `/experiences` Performance 98, LCP 1.9s, CLS 0, TBT 0ms.
  Accessibility, Best Practices and SEO are 100 on both.
- Production console: no errors on `/` or `/experiences`.
- Production deployment: https://project1-gamma-topaz.vercel.app/

## Portfolio image upgrade (2026-12-09)

Implemented:
- Replaced six project images with new 4:3 editorial photography for finance,
  climate, logistics, education, wellness and healthcare.
- Added local WebP files at 480, 800 and 1184 px, with `srcset`, `sizes`,
  width/height attributes, lazy loading and per-image focal points.
- Added `src/styles/portfolio.css` for 4:3 media, `object-fit: cover`, contained
  hover zoom, consistent card spacing and responsive grid columns.
- Updated `ProjectRail` and the case-study hero to use the same media.
- Fixed Work page accessibility findings for the scramble label and project-card
  accessible names.

Verification:
- `npm run build` passes; 58 routes prerendered.
- All 18 new image files return HTTP 200.
- No horizontal overflow at 320, 390, 768, 1024 and 1440 px.
- Local `/work` Lighthouse: Performance 91, Accessibility 100, Best Practices 96,
  SEO 92, LCP 3.3s, CLS 0.004, TBT 0ms. The local SEO score is limited by the
  preview server canonical fallback.
- Production `/work` Lighthouse: Performance 99, Accessibility 100, Best Practices
  100, SEO 100, LCP 1.7s, CLS 0, TBT 0ms.
- Production console: no errors on `/work`.
- Production deployment: https://project1-gamma-topaz.vercel.app/work
- The preview browser pauses CSS animations, so reveal and hover smoothness were
  not observed; final layout, image fit and computed styles were checked.

## Advanced interaction motion (2026-12-09)

Implemented:
- Navigation: one active section, staggered mega-menu items, connected rail,
  scrollable long panel, keyboard open/close and focus return.
- Mission Control signal travel, target pulse and linked-domain highlights.
- Solution Studio blueprint assembly and recommended-tool stagger.
- Opportunity Mapper step transitions and report reveal.
- Architecture Explorer trace spine and panel transition.
- Automation Playground execution signals, failure path, keyboard connection,
  drag fix and horizontally scrollable mobile canvas.
- Digital Twin comparison bars and value transitions.
- Innovation Lab progressive chart drawing.
- Work filter transition, rail drag, dot indicators and case-study reveal.
- Global Presence map arcs and footer pointer-responsive data waves.
- Local SVG favicon; no new runtime dependencies.

Verification:
- `npm run build` passes; 58 routes prerendered.
- All 58 routes pass at 1440 px and 390 px: HTTP 200, rendered main content,
  no console errors and no horizontal overflow.
- Key routes pass at 768 px and 1024 px with no horizontal overflow.
- Navigation, Mission Control, Studio, Opportunity Mapper, Architecture Explorer,
  Automation Playground, Digital Twin, Innovation Lab, Work rail/filter and
  Global Presence interactions were exercised with Playwright.
- Reduced motion: route animation is 0s, text is visible and no page overflows.
- Local `/work` Lighthouse: Performance 100, Accessibility 100, Best Practices
  100, SEO 100, LCP 1.1s, CLS 0.005, TBT 0ms.
- Local homepage Lighthouse: Performance 94–95, Accessibility 100, Best
  Practices 100, SEO 100, LCP 3.0–3.1s, CLS 0, TBT 0ms.
- Production baseline homepage before this change: Performance 88, LCP 3.7s.
- Production `/work` Lighthouse: Performance 99, Accessibility 100, Best
  Practices 100, SEO 100, LCP 1.5s, CLS 0, TBT 0ms.
- Production homepage Lighthouse: Performance 90, Accessibility 100, Best
  Practices 100, SEO 100, LCP 3.5s, CLS 0, TBT 0ms.
- Production all 58 routes: HTTP 200, rendered main content, no console errors
  and no horizontal overflow.
- Production `/book` timezone hydration mismatch fixed by starting at UTC and
  applying the visitor timezone after mount.
- Production deployment: https://project1-gamma-topaz.vercel.app/
- No GitHub remote is configured, so the commits remain local.

## Homepage hero redesign and GitHub handoff (2026-12-09–10)

- Reworked the existing `HeroExperience` composition without replacing its
  interactive orbital illustration or adding animation dependencies.
- Set responsive headline sizing with `clamp()`, applied the mint-to-blue
  gradient across “in motion,” enlarged the desktop orbital/core, and balanced
  the two-column layout around the existing description, CTAs and capability
  tags.
- Kept a natural stacked layout for tablet/mobile, aligned desktop heroes to
  the viewport, and retained reduced-motion handling.

### Verification

- `npm run build` passes and prerenders 58 routes.
- Playwright layout checks at 1920×1080, 1600×900, 1440×900, 1366×768,
  1280×800, 1024×768, 810×781, 768×1024, 390×844 and 360×800: heading fits,
  desktop columns do not overlap, CTAs align at 1024px and wider tested desktop
  sizes, and no horizontal overflow occurs.
- Orbital Security selection updates the readout; reduced-motion mode disables
  orbit animation.
- Vercel production deployment is Ready; production homepage and `/work`,
  `/work/northstar-care`, `/lab` and `/estimate` return HTTP 200. Production
  hero measured 109px at 1440×900 with the hero ending at the viewport edge.

### Risks and handoff

- User supplied `https://github.com/Chirag90121906/IT-Company-Website-.git`;
  it is a public, empty repository with `main` as its default branch.
- Updated the README with the live Vercel URL and setup/deployment requirements;
  `.gitignore` now excludes `.env.*` while allowing the placeholder
  `.env.example`.
- Checked tracked files and history for credential-file names and common secret
  patterns; only `.env.example` matched. Build output, `node_modules`, and local
  Vercel metadata are ignored/untracked.
- GitHub CLI was installed, but browser authorization was not completed; the
  user declined the latest device-authorization prompt. No remote was added, no
  commit was created, and nothing was pushed. Resume after user completes
  `gh auth login --web --hostname github.com --git-protocol https`.
- The worktree also contains existing uncommitted changes outside this hero
  update; leave them untouched unless the user confirms they should be included.

## GitHub publication handoff (2026-12-10)

- User explicitly authorized publishing the full project to
  `https://github.com/Chirag90121906/IT-Company-Website-.git` and requested the
  Vercel preview link in the repository. The README already contains the live
  URL `https://project1-gamma-topaz.vercel.app/`.
- Confirmed the remote repository has no refs yet. Added it locally as `origin`.
- `npm run build` passes, including prerendering 58 routes; `git diff --check`
  passes. Ignored local build output, dependencies, Vercel metadata and local
  environment files were not staged.
- Committed all non-ignored workspace changes on
  `feature/aetheron-upgrade` as `3dbc7e6` (`feat: refine Aetheron hero and
  navigation`).
- Initial push to `main` cannot authenticate: `gh auth status` reports no
  GitHub session and noninteractive HTTPS push reports no password. A GitHub
  device authorization is now pending at `https://github.com/login/device`.
- Next: finish the requested device authorization, push `HEAD` to `origin/main`,
  then verify the remote commit and repository README. No push has succeeded yet.

## GitHub publication completion (2026-12-10)

- GitHub device authorization completed. Push to `origin/main` succeeded.
- Verified `refs/heads/main` resolves to `9c5d8161248ce2496af09f7507ef033219915308`, matching the local commit.
- Verified `README.md` contains the production preview link.
- Build passed before push; working tree was clean immediately after publication.

## Homepage hero and Signature Identity refinement (2026-12-10)

### Design decision

- Preserve the existing Aetheron dark palette, Manrope typography, mint-to-blue
  hero gradient, orbital illustration and morphing identity artwork. Fix the
  compressed line metrics and legacy outline conflict; give the signature
  section a fuller two-column composition and reduce the transition into the
  adjacent homepage section. The user authorized publication to GitHub and
  Vercel.

### Delivered

- Removed the hero gradient word's inherited italic outline treatment and
  increased responsive line-height while retaining its size and two-line form.
- Enlarged and rebalanced the Signature Identity heading, supporting copy and
  SVG; reduced its outer padding and the following homepage section's top gap.
- Kept the morphing mark interactive while limiting pointer work to the visual,
  applying tilt via animation-frame CSS updates and pausing off-screen paths.

### Verified

- `npm run build`: passed; TypeScript, Vite production build and prerender of
  all 58 routes completed.
- `git diff --check`: passed.
- Production preview rendered at 1920×1080, 1600×900, 1440×900, 1366×768,
  1280×800, 1024×768, 810×781, 768×1024, 390×844 and 360×800. No horizontal
  overflow, heading clipping or hero-column overlap; the gradient has no
  text-stroke at any tested breakpoint.
- At 1440×900, the Signature Identity heading measured 73px, copy 19px and SVG
  520px; at 390×844, heading 42px, copy 17px and SVG 342px. No title overflow.
- Security module selection updates the orbital readout; Signature Identity
  tilt responds to pointer movement, resets on pointer exit, pauses off-screen
  and respects reduced-motion preference.
- Inspected production-preview screenshots at desktop hero, mobile hero and
  Signature Identity; the following section begins without the former oversized
  gap.

### Release status

- The Vercel CLI is available through `npx`; `npx --yes vercel whoami`
  authenticated and `.vercel/project.json` links the existing `project1`.
- Published to GitHub `main` as `974d6b6e317b51c51166e949e6254168766ed216`;
  verified `refs/heads/main` points to that commit.
- Vercel production deployment `dpl_5dB74gsEQJjqwoti9Czo4aQskLcc` is Ready and
  aliased to https://project1-gamma-topaz.vercel.app/.
- Production browser checks at 1440×900 and 390×844 confirmed responsive
  heading and Signature Identity sizing, no overflow and no gradient text
  stroke. Unauthenticated HTTP checks returned 200 for `/`, `/work`,
  `/work/northstar-care`, `/lab`, `/estimate` and `/contact`.
