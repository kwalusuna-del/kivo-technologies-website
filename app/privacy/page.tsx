import { createPageMetadata } from "@/lib/seo";
export const metadata = { title: "Privacy Policy", description: "How KIVO Technologies collects, uses, stores and protects information submitted through its website.", alternates: { canonical: "/privacy" } };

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
      <h2>Cookies and analytics</h2>
      <p>This website may use essential technical features required to operate and protect the service. We do not intentionally use the contact form to collect advertising profiles. If analytics or additional tracking tools are introduced, this policy should be updated to explain them.</p>
      <h2>Changes to this policy</h2>
      <p>We may update this policy when our website or data-handling practices change. The latest version will be published on this page.</p>
      <p><strong>Contact:</strong> KIVO Technologies · <a href="mailto:info@kivotechnologies.co.ke">info@kivotechnologies.co.ke</a></p>
    </div></section>
  </main>;
}
