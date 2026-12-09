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

## Lighthouse homepage (mobile, simulated)

Best of two local runs after the performance pass:

- Performance: 95
- Accessibility: 100
- Best Practices: 96
- SEO: 100
- LCP: 2.9s
- FCP: 1.1s
- TBT: 0ms
- CLS: 0

The second run scored Performance 93 with the same LCP. Results vary between runs.

## Interaction checks

- Opportunity Mapper: context, challenge and outcome steps generate a report; the download control is present.
- Mission Control: nine nodes render; selecting a node updates the detail panel.
- Architecture Explorer: nine layers render; trace and reset work.
- Automation Playground: the sample workflow completes five nodes and shows the output.

## Remaining issues

- LCP remains 2.9s in simulated mobile throttling, above the 2.5s target. The main contributor is main-thread work during the hero render.
- Backend environment variables are not configured, so enquiry, newsletter, booking, admin, portal, and AI features remain unconfigured or report `not_configured`.
- No local Git remote is configured, so changes are committed locally only.
- Local Vite preview serves the root HTML for extensionless routes, which causes hydration warnings. Production Vercel serves the prerendered route files; production verification is required after deployment.
