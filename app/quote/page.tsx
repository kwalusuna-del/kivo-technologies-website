import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight, ClipboardList, MessageCircle, SearchCheck } from "lucide-react";

export const metadata = createPageMetadata(
  "Get a Quote",
  "Tell KIVO Technologies about your website, software, IT, business systems or networking project in Kenya. Share your goals and request a tailored project discussion.",
  "/quote"
);

const steps = [
  { icon: ClipboardList, title: "Share the essentials", text: "Describe the challenge, the outcome you want and any important requirements or deadlines." },
  { icon: SearchCheck, title: "We review the scope", text: "We look at the information you provide and may ask follow-up questions to understand the work clearly." },
  { icon: MessageCircle, title: "Discuss the next step", text: "We get in touch to clarify priorities and determine a practical way forward before preparing a proposal." }
];

export default function Quote() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Plan your next move</span>
          <h1 className="display">Let’s shape a<br /><span className="red-text">smart solution.</span></h1>
          <p>Share your goals, requirements and priorities. We’ll use the details to understand the scope of your project and identify a useful next step.</p>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="service-card">
            <h2 className="display" style={{ fontSize: 30, marginTop: 0 }}>Request a project quote</h2>
            <p className="muted" style={{ lineHeight: 1.8 }}>
              KIVO Technologies works across digital and web solutions, business systems, IT support, fibre and network infrastructure, and practical digital business support. Every project has different needs, so we begin by understanding what you are trying to achieve rather than assuming a standard package will fit.
            </p>
            <p className="muted" style={{ lineHeight: 1.8 }}>
              To get started, use our enquiry form and select the service that best matches your request. Include useful context such as the type of organisation, current setup, key requirements, approximate scale and preferred timeline. Please do not send passwords, payment card details or other sensitive account credentials through the form.
            </p>
            <h2 className="display" style={{ fontSize: 25, marginTop: 34 }}>What happens next?</h2>
            <div className="grid-3" style={{ marginTop: 20 }}>
              {steps.map(({ icon: Icon, title, text }, index) => (
                <div key={title}>
                  <div className="card-icon"><Icon /></div>
                  <span className="eyebrow">STEP 0{index + 1}</span>
                  <h3>{title}</h3>
                  <p className="muted" style={{ lineHeight: 1.7 }}>{text}</p>
                </div>
              ))}
            </div>
            <p className="muted" style={{ lineHeight: 1.8, marginTop: 24 }}>
              A quote depends on the agreed scope, technical requirements and any third-party services or equipment involved. Submitting an enquiry does not create a commitment to proceed. We will discuss the requirements with you before confirming a proposal, pricing or delivery expectations.
            </p>
            <Link href="/contact" className="btn" style={{ marginTop: 18 }}>Continue to enquiry form <ArrowUpRight /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
