# Aetheron upgrade plan

1. Critical fixes
   - Make route metadata server-visible through static generation.
   - Add self-referencing canonical URLs, unique titles and descriptions.
   - Replace the fictional OG description.
   - Add per-page branded OG image support.
   - Complete sitemap, robots, llms.txt, and 404 handling.

2. Security and performance
   - Add security headers and security.txt.
   - Add JSON-LD by route.
   - Improve image dimensions, lazy loading, font loading, and code splitting.
   - Reduce main-thread work for LCP.

3. Design system and UX
   - Formalise CSS design tokens.
   - Keep dark/light theme and add a no-flash theme script.
   - Add sticky CTA, scroll progress, and back-to-top control.
   - Keep command palette and improve keyboard access.

4. Motion
   - Document the motion system.
   - Add reduced-motion CSS and a footer toggle.
   - Keep premium animations with static fallbacks.

5. Innovative features
   - Move assistant API to Anthropic with streaming.
   - Keep estimator and AI-readiness tools.
   - Upgrade legal pages with navigation and summaries.
   - Add contact validation and success states.

6. Accessibility, trust, and analytics
   - Add skip link, focus styles, landmarks, and cookie consent.
   - Add status and built-with sections.
   - Add privacy-friendly analytics after consent.

7. Verification and deployment
   - Run build, typecheck, audits, and responsive checks.
   - Deploy to the existing Vercel project.
   - Write REPORT.md, PLACEHOLDERS.md, and CHANGELOG.md.
