# KIVO Technologies Website

Premium corporate website for KIVO Technologies, built with Next.js App Router, React, TypeScript and Tailwind CSS.

## Brand direction
- **Brand:** KIVO Technologies
- **Tagline:** Building Tomorrow, Today.
- **Slogan:** When You Smile, We Smile.
- **Philosophy:** Knowledge. Innovation. Vision. Opportunities.
- **Visual identity:** midnight black, crimson red, white and silver-grey.

## Included routes
- Home, About, Services and individual service pages
- Solutions, Projects, Contact and Quote request
- Privacy policy and terms (drafts requiring legal/business review)

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Validation
```bash
npm run typecheck
npm run build
```

## Contact form delivery
The contact API validates submissions and forwards them to a server-side webhook. Configure these deployment environment variables:
- `CONTACT_WEBHOOK_URL`: HTTPS endpoint accepting a JSON POST.
- `CONTACT_WEBHOOK_SECRET`: optional bearer token.

Until configured, the API returns a clear service-unavailable response. It does not pretend enquiries have been delivered.

## Deployment
This is a standard Next.js application. For Cloudflare Pages, use the current Cloudflare-supported Next.js/OpenNext workflow and configure its build adapter and environment variables. Confirm the target Cloudflare project and deployment method before switching the live domain.

## Content integrity
No client names, testimonials, awards, certifications, office addresses, phone numbers or performance statistics have been invented. Add verified company contact details and approved case studies before launch. Privacy and terms pages are draft copy and need legal review.
