# Brian Khaemba Walusuna — Independent CV Platform

This application lives in the KIVO Technologies website repository but is deployed as a separate Cloudflare Worker. Its code, deployment target and hostname are independent of the company website.

## Public URLs
- Profile: https://cv.kivotechnologies.co.ke/
- Privacy-safe CV: https://cv.kivotechnologies.co.ke/cv
- Sitemap: https://cv.kivotechnologies.co.ke/sitemap.xml

## Privacy
The public profile and print-ready CV deliberately omit the phone number and personal email address. Enquiries are submitted through `POST /api/contact`. The recipient address is held only as a Cloudflare Worker secret named `CONTACT_TO_EMAIL`; it must never be placed in source code or public HTML.

The contact route also requires the Cloudflare Email Sending binding to be configured and the sending domain onboarded. Until the secret and binding are configured, the form returns an honest service-unavailable response rather than claiming an enquiry was delivered.

## Deploy
From the repository root:
```sh
npx wrangler deploy --config cv-platform/wrangler.jsonc
```

The independent GitHub Actions workflow deploys only when files under `cv-platform/` change.

## SEO
The profile includes a unique title and description, canonical URL, Open Graph metadata, Person structured data, crawlable HTML content, robots.txt and XML sitemap. Request indexing in Google Search Console after the custom domain is live.

## CV updates
Update the profile and print-ready CV content in `worker.js`. Keep the public contact privacy rule intact. Do not add personal phone or email values to source, page metadata, schema or generated public CV.
