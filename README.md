# KIVO Technologies Website

A premium, responsive company website for KIVO Technologies, built with Next.js App Router, React, TypeScript and Tailwind CSS and deployed to Cloudflare Workers through OpenNext.

## Brand
- **Brand:** KIVO Technologies
- **Tagline:** Building Tomorrow, Today.
- **Philosophy:** Knowledge. Innovation. Vision. Opportunities.
- **Identity:** abstract signal/network mark, midnight black, crimson red, white and silver-grey.

## Website routes
- Home, About, Services and individual service pages
- Solutions, Projects, Contact and Quote request
- Privacy policy and Terms of Service

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Preview the Cloudflare runtime
```bash
npm run preview
```
This builds the OpenNext output and starts a local Worker preview. Cloudflare bindings use local simulation unless configured for remote development.

## Quality checks
```bash
npm run typecheck
npm run qa
npm run cf:build
```
The automated smoke suite checks the brand, routes, SEO metadata, structured data, crawler discovery, contact validation, D1 binding and email notification configuration. See [the 20-point release matrix](docs/website-quality-matrix.md).

## Contact form
The contact form:
- Validates and stores enquiries in a private Cloudflare D1 database.
- Sends an internal notification through Cloudflare Email Service from `info@kivotechnologies.co.ke` to the verified destination configured in Cloudflare.
- Uses the `CONTACTS_DB` D1 binding, `CONTACT_EMAIL` send-email binding and the Worker secret `CONTACT_EMAIL_TO`.
- Applies same-origin checks, request-size limits, field validation and a honeypot.

The public `info@kivotechnologies.co.ke` address uses Cloudflare Email Routing. It is a forwarding address, not a separately hosted mailbox.

## Website analytics
- A lightweight first-party tracker records page views after client-side navigation.
- Cloudflare edge location metadata provides approximate country, region and city where available.
- The analytics table stores page path, referring hostname, approximate location and visit time. It does not store IP addresses, names, GPS coordinates or advertising identifiers.
- The tracker respects the browser Do Not Track signal and does not set an analytics cookie.
- The private dashboard is available at `/insights` and requires the `ANALYTICS_DASHBOARD_KEY` Worker secret. It reports page views, not unique people.

## Deployment
The production Worker is configured in `wrangler.jsonc`. Build and deploy with:
```bash
npm run deploy
```
The Cloudflare managed build currently runs `npm run cf:build` followed by `npx wrangler deploy`.

## Content integrity
No client names, testimonials, awards, certifications, office addresses, phone numbers or performance statistics have been invented. The Projects page describes verified technical capabilities rather than fabricated case studies. The Privacy Policy and Terms of Service should receive legal/business review before being treated as final legal advice or contractual terms.
