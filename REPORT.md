# Aetheron upgrade report

## Implemented

- Static generation for public routes.
- Self-referencing canonical URLs and unique metadata per route.
- Branded Open Graph images.
- Security headers and security.txt.
- Anthropic streaming assistant API.
- Structured data, accessibility improvements, status page, cookie consent, and reduced-motion toggle.

## Lighthouse homepage (mobile, simulated)

- Performance: 90
- Accessibility: 100
- Best Practices: 96
- SEO: 100
- LCP: 3.4s
- FCP: 2.0s
- TBT: 0ms
- CLS: 0.002

## Remaining issues

- LCP remains above the 2.0s target. The main contributor is late font loading and main-thread work during the hero render.
- Backend environment variables are not configured, so enquiry, newsletter, booking, admin, portal, and AI features remain unconfigured or report `not_configured`.
- No local Git remote is configured, so changes are committed locally only.
