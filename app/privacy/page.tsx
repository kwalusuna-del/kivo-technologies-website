import { createPageMetadata } from "@/lib/seo";
export const metadata = createPageMetadata("Privacy Policy", "How KIVO Technologies collects, uses, stores and protects information submitted through its website.", "/privacy");

export default function Privacy() {
  return <main>
    <section className="page-hero"><div className="container"><span className="eyebrow">Your information</span><h1 className="display">Privacy <span className="red-text">policy.</span></h1><p>How KIVO Technologies handles information shared through this website.</p></div></section>
    <section className="section"><div className="container legal-copy">
      <p><strong>Last updated: 22 December 2026.</strong> This policy explains how KIVO Technologies handles personal information submitted through kivotechnologies.co.ke. It should be read together with any service-specific agreement or notice that applies to a particular engagement.</p>
      <h2>Information we collect</h2>
      <p>When you submit an enquiry, we collect the information you choose to provide: your name, email address, phone number (if supplied), company or organisation (if supplied), selected service and message. The contact form also uses a hidden anti-spam field. We do not ask for passwords, payment-card details or sensitive personal information through this form.</p>
      <h2>Why we use it</h2>
      <p>We use enquiry information to understand your request, respond to you, assess a potential project, prepare a quotation where requested and maintain a record of business correspondence. We do not sell enquiry information.</p>
      <h2>Storage and service providers</h2>
      <p>Website enquiries are stored in a restricted Cloudflare D1 database connected to the website's server-side application. The database is configured with an APAC primary-location hint. Cloudflare also provides website hosting and email routing. The contact form also sends a notification of each new enquiry from info@kivotechnologies.co.ke to KIVO’s verified destination address using Cloudflare Email Service. Messages sent directly to info@kivotechnologies.co.ke are handled through Cloudflare Email Routing. These providers may process information outside Kenya as part of delivering their services.</p>
      <h2>Access, security and retention</h2>
      <p>Enquiry records are not exposed through a public database endpoint. Access is limited through the website's hosting account and server-side database binding. We apply reasonable technical and organisational safeguards, but no internet service can guarantee absolute security. We retain enquiries only for as long as reasonably needed to respond, manage the business relationship, maintain appropriate records or meet legal obligations, after which they should be securely deleted.</p>
      <h2>Your privacy rights</h2>
      <p>Subject to applicable law, you may ask to access, correct or request deletion of personal information you have submitted, or raise an objection to certain processing. To make a request, email <a href="mailto:info@kivotechnologies.co.ke">info@kivotechnologies.co.ke</a> and describe your request. We may need to verify your identity before acting.</p>
      <h2>Website analytics and location information</h2>
      <p>We collect basic page-view statistics to understand how visitors use the website and which services attract interest. Cloudflare provides an approximate country, region and city from the network request. We record the page path, referring website hostname, approximate location and visit time. We do not store visitor IP addresses, names, precise GPS coordinates, advertising identifiers or full browsing histories. The analytics tracker does not set an analytics cookie and respects the browser Do Not Track signal. Location can be unavailable or approximate, particularly when a visitor uses a VPN, proxy or mobile network. Analytics are used for website improvement and security, not to identify or profile individual visitors.</p>
      <p>Website analytics are stored in the website’s restricted Cloudflare D1 database and are accessible only through a private, access-key-protected dashboard. We retain analytics records for as long as reasonably needed for website reporting and improvement, and will review retention periodically.</p>
      <h2>Changes to this policy</h2>
      <p>We may update this policy when our website or data-handling practices change. The latest version will be published on this page.</p>
      <p><strong>Contact:</strong> KIVO Technologies · <a href="mailto:info@kivotechnologies.co.ke">info@kivotechnologies.co.ke</a></p>
    </div></section>
  </main>;
}
