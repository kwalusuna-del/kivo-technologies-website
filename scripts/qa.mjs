import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const checks = [];
function check(name, fn) {
  try { fn(); checks.push({ name, ok: true }); }
  catch (error) { checks.push({ name, ok: false, error: error.message }); }
}

const pkg = JSON.parse(read("package.json"));
const nextConfig = read("next.config.mjs");
const seoHelper = read("lib/seo.ts");
const home = read("app/page.tsx");
const motion = read("components/network-motion.tsx");
const brand = read("components/brand-symbol.tsx");
const brandAsset = read("public/kivo-brand.svg");
const about = read("app/about/page.tsx");
const serviceDetail = read("app/services/[slug]/page.tsx");
const header = read("components/site-header.tsx");
const footer = read("components/site-footer.tsx");
const layout = read("app/layout.tsx");
const sitemap = read("app/sitemap.ts");
const robots = read("app/robots.ts");
const llms = read("public/llms.txt");
const contact = read("app/contact/page.tsx");
const contactApi = read("app/api/contact/route.ts");
const contactLayout = read("app/contact/layout.tsx");
const privacy = read("app/privacy/page.tsx");
const projectPage = read("app/projects/page.tsx");
const wrangler = read("wrangler.jsonc");
const favicon = read("public/favicon.svg");
const appIcon = read("app/icon.svg");
const og = read("app/opengraph-image.tsx");
const css = read("app/globals.css");
const migration = read("migrations/0001_create_website_enquiries.sql");
const headers = read("public/_headers");
const readme = read("README.md");

check("Cloudflare production build script exists", () => assert.ok(pkg.scripts["cf:build"]));
check("deploy command builds before publishing", () => assert.match(pkg.scripts.deploy, /cf:build/) && assert.match(pkg.scripts.deploy, /wrangler deploy/));
check("README documents the real contact delivery path", () => assert.match(readme, /Cloudflare D1/) && assert.match(readme, /Cloudflare Email Service/) && assert.doesNotMatch(readme, /CONTACT_WEBHOOK_URL/));
check("repeatable QA script is registered", () => assert.equal(pkg.scripts.qa, "node scripts/qa.mjs"));
check("local Cloudflare bindings are enabled in Next dev", () => assert.match(nextConfig, /initOpenNextCloudflareForDev/));
check("local Worker preview script is available", () => assert.match(pkg.scripts.preview, /opennextjs-cloudflare preview/));
check("homepage has a clear primary proposition", () => assert.match(home, /Make room for/));
check("homepage presents the complete service mix", () => assert.match(home, /Connectivity & Networking/) && assert.match(home, /Digital & Web Solutions/));
check("homepage has a contact conversion path", () => assert.match(home, /href="\/contact"/));
check("network illustration includes fibre and routing", () => assert.match(motion, /FIBRE/) && assert.match(motion, /CORE/) && assert.match(motion, /WIRELESS/));
check("network animation avoids the failing SVG pathLength prop", () => assert.doesNotMatch(motion, /pathLength/));
check("brand symbol is an abstract graphic, not a K letter", () => assert.match(brand, /<svg/) && assert.doesNotMatch(brand, />K</));
check("header uses the abstract brand symbol", () => assert.match(header, /BrandSymbol/));
check("about page uses the abstract symbol instead of a K letter", () => assert.match(about, /BrandSymbol/) && assert.doesNotMatch(about, /visual-k/));
check("service pages use the abstract signal symbol", () => assert.match(serviceDetail, /BrandSymbol/) && assert.doesNotMatch(serviceDetail, /visual-k/));
check("brand lockup asset is available for search metadata", () => assert.match(brandAsset, /KIVO/) && assert.match(layout, /kivo-brand[.]svg/));
check("footer uses the abstract brand symbol", () => assert.match(footer, /BrandSymbol/));
check("verified public email appears in footer", () => assert.match(footer, /info@kivotechnologies\.co\.ke/));
check("canonical site metadata is configured", () => assert.match(layout, /alternates: \{ canonical: "\/" \}/));
check("page-specific Open Graph and Twitter metadata helper exists", () => assert.match(seoHelper, /openGraph:/) && assert.match(seoHelper, /twitter:/) && assert.match(seoHelper, /canonical: path/));
check("home and dynamic service pages use page-specific metadata", () => assert.match(home, /createPageMetadata/) && assert.match(serviceDetail, /createPageMetadata/));
check("Organization and WebSite structured data are present", () => assert.match(layout, /Organization/) && assert.match(layout, /WebSite/));
check("robots exposes sitemap and blocks API routes", () => assert.match(robots, /sitemap/) && assert.match(robots, /\/api\//));
check("sitemap includes contact and networking portfolio", () => assert.match(sitemap, /contact/) && assert.match(sitemap, /projects/));
check("LLM discovery file lists real contact address", () => assert.match(llms, /info@kivotechnologies\.co\.ke/));
check("contact page has required validated fields", () => assert.match(contact, /name="name" required/) && assert.match(contact, /name="email" type="email" required/) && assert.match(contact, /name="message" required/));
check("contact form posts to its server route", () => assert.match(contact, /fetch\("\/api\/contact"/));
check("contact API validates origin and input bounds", () => assert.match(contactApi, /allowedOrigins/) && assert.match(contactApi, /requestOrigin/) && assert.match(contactApi, /message\.length > 4000/));
check("contact API has honeypot and D1 persistence", () => assert.match(contactApi, /body\.website/) && assert.match(contactApi, /CONTACTS_DB/) && assert.match(contactApi, /INSERT INTO website_enquiries/));
check("D1 database binding is configured", () => assert.match(wrangler, /CONTACTS_DB/) && assert.match(wrangler, /5081bd69-1c86-43eb-9861-319c9acc6930/));
check("Cloudflare email notification binding is configured", () => assert.match(wrangler, /send_email/) && assert.match(wrangler, /CONTACT_EMAIL/) && assert.match(wrangler, /remote/));
check("Contact notification uses KIVO sender", () => assert.match(contactApi, /from: "info@kivotechnologies[.]co[.]ke"/));
check("Notification delivery status is stored", () => assert.match(contactApi, /notification_status/) && assert.match(migration, /notification_status/));
check("contact page has dedicated SEO metadata", () => assert.match(contactLayout, /canonical: "\/contact"/));
check("privacy policy reflects actual storage and contact handling", () => assert.match(privacy, /Cloudflare D1/) && assert.match(privacy, /info@kivotechnologies/));
check("network portfolio accurately describes fibre and field work", () => assert.match(projectPage, /Fibre-optic infrastructure/) && assert.match(projectPage, /OTDR/));
check("social share image uses abstract symbol", () => assert.match(og, /KIVO Technologies/) && assert.doesNotMatch(og, /fontSize: "54px"/));
check("favicon is an SVG signal mark", () => assert.match(favicon, /<svg/) && assert.match(favicon, /linearGradient/));
check("Next.js generated app icon no longer uses the K monogram", () => assert.match(appIcon, /linearGradient/) && assert.doesNotMatch(appIcon, /M14 10h12/));
check("motion respects reduced-motion preference", () => assert.match(css, /prefers-reduced-motion/));
check("font rendering does not depend on third-party imports", () => assert.doesNotMatch(css, /@import/));
check("static assets have immutable caching and security headers", () => assert.match(headers, /immutable/) && assert.match(headers, /X-Content-Type-Options/));
check("D1 migration creates protected enquiry table and indexes", () => assert.match(migration, /CREATE TABLE IF NOT EXISTS website_enquiries/) && assert.match(migration, /CREATE INDEX/));

const failures = checks.filter((item) => !item.ok);
console.log(`KIVO website QA: ${checks.length - failures.length}/${checks.length} passed`);
for (const item of checks) console.log(`${item.ok ? "PASS" : "FAIL"}  ${item.name}${item.error ? ` — ${item.error}` : ""}`);
if (failures.length) process.exitCode = 1;
