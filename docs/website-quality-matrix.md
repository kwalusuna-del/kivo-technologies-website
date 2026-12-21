# KIVO Website Release Validation

This release gate complements the automated TypeScript, QA smoke-test and production-build workflows.

## 20-point release matrix

1. **Dependency setup** — install the repository's declared dependencies on Node.js 22.
2. **TypeScript** — run `npm run typecheck` with no errors.
3. **Production compilation** — run the Next.js production build.
4. **Cloudflare compilation** — run `npm run cf:build` with the OpenNext Cloudflare adapter.
5. **Brand mark** — confirm the abstract signal symbol replaces the old standalone K initial in the header, footer, About page, favicon and share artwork.
6. **Brand metadata** — confirm the new SVG lockup is the Organization logo in structured data.
7. **Homepage proposition** — verify the primary headline, service mix and contact conversion path.
8. **Networking story** — verify fibre, core routing, wireless, systems and security appear in the network visual.
9. **Portfolio accuracy** — verify the networking page describes real capabilities without invented customers or outcomes.
10. **Navigation** — verify desktop and mobile navigation use the same route set and accessible menu state.
11. **Responsive styles** — verify breakpoint rules exist for tablet and mobile layouts.
12. **Motion accessibility** — verify reduced-motion styles are present.
13. **SEO metadata** — verify per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards through the shared metadata helper.
14. **Structured data** — verify Organization and WebSite JSON-LD.
15. **Crawler discovery** — verify robots rules and sitemap routes.
16. **AI/search discovery** — verify the public `llms.txt` contains accurate company scope and contact details.
17. **Contact form validation** — verify required fields, email validation and field length limits.
18. **Contact abuse controls** — verify same-origin checks, request-size limits and honeypot handling.
19. **Enquiry persistence** — verify server-side inserts into the private Cloudflare D1 database and notification status tracking.
20. **Email notification and privacy** — verify Cloudflare Email Service binding configuration, verified-destination notification flow and privacy-policy disclosure.

## Verification notes

- The automated smoke suite is maintained in `scripts/qa.mjs`.
- The live D1 schema is versioned in `migrations/0001_create_website_enquiries.sql`.
- The contact notification destination is stored as a Cloudflare Worker secret, not committed to source control.
- Visual viewport review and a real public form submission remain final live-site checks after the production deployment is confirmed.
