import Link from "next/link";
import { ArrowUpRight, Cable, Network, RadioTower, Router, Activity, ShieldCheck, Waypoints } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = {
  title: "Networking & Fibre Infrastructure",
  description: "Explore KIVO Technologies networking capabilities, including fibre infrastructure, structured cabling, wireless networks, routing and network support in Kenya.",
  alternates: { canonical: "/projects" },
};

const capabilities = [
  { icon: Cable, number: "01", title: "Fibre-optic infrastructure", text: "Fibre route planning, FTTH and business connectivity installations, cable handling, splicing, closures and optical fault investigation." },
  { icon: Waypoints, number: "02", title: "OSP & field deployment", text: "Outside-plant surveys, route assessment, pole-line planning, cable deployment coordination and practical field documentation." },
  { icon: Router, number: "03", title: "Routing & IP networking", text: "MikroTik configuration, IP addressing, VLANs, static routing, bandwidth management and customer-edge connectivity." },
  { icon: RadioTower, number: "04", title: "Wireless & LAN networks", text: "Wireless links, LAN design, structured cabling, network extensions and connectivity troubleshooting." },
  { icon: Activity, number: "05", title: "Testing & fault resolution", text: "Optical power checks, OTDR-based fault investigation, LOS troubleshooting, link verification and service restoration support." },
  { icon: ShieldCheck, number: "06", title: "Network operations", text: "DIA and business connectivity support, network monitoring practices, incident investigation and ongoing technical assistance." },
];

export default function Projects() {
  return <main>
    <section className="page-hero networking-hero">
      <div className="container">
        <Reveal><span className="eyebrow">Network engineering / Fibre / Connectivity</span>
        <h1 className="display">Built to connect.<br/><span className="red-text">Engineered to perform.</span></h1>
        <p>Networking is a core KIVO capability. From fibre infrastructure in the field to routing, wireless and business connectivity, we bring practical network knowledge together with dependable technical execution.</p>
        <div className="networking-hero-tags"><span>FIBRE OPTICS</span><span>MIKROTIK & IP</span><span>OSP NETWORKS</span><span>DIA CONNECTIVITY</span></div>
        </Reveal>
      </div>
      <div className="networking-hero-glow" aria-hidden="true"/>
    </section>
    <section className="section networking-capabilities">
      <div className="container">
        <Reveal><span className="eyebrow">Networking work & capabilities</span><h2 className="display networking-title">From the physical layer<br/>to the <span className="red-text">IP layer.</span></h2><p className="networking-intro">A network is more than a cable or a router. We consider the complete path: physical infrastructure, optical performance, switching and routing, customer connectivity and operational support.</p></Reveal>
        <div className="network-capability-grid">
          {capabilities.map(({icon:Icon,number,title,text},i)=><Reveal key={number} delay={i*.07}><article className="network-capability-card"><div className="network-capability-head"><span>{number} / 06</span><Icon size={23}/></div><h3>{title}</h3><p>{text}</p><div className="capability-line"/></article></Reveal>)}
        </div>
      </div>
    </section>
    <section className="section networking-approach">
      <div className="container networking-approach-grid">
        <Reveal><span className="eyebrow">How we approach network projects</span><h2 className="display">Reliable connectivity starts with <span className="red-text">the details.</span></h2><p>We focus on understanding the environment, documenting the design, testing the link and resolving faults methodically. Each engagement is scoped around the site, service requirements and available infrastructure.</p><Link href="/contact" className="btn">Discuss a network project <ArrowUpRight/></Link></Reveal>
        <Reveal className="networking-checklist" delay={.12}>
          <div><b>01</b><span><strong>Assess</strong><small>Understand the site, route, topology and service requirements.</small></span></div>
          <div><b>02</b><span><strong>Plan</strong><small>Define the physical layout, equipment, addressing and implementation approach.</small></span></div>
          <div><b>03</b><span><strong>Deploy & configure</strong><small>Implement infrastructure and configure network services to the agreed scope.</small></span></div>
          <div><b>04</b><span><strong>Test & support</strong><small>Verify connectivity, document the outcome and support troubleshooting.</small></span></div>
        </Reveal>
      </div>
    </section>
    <section className="section networking-note-section">
      <div className="container"><Reveal className="networking-note"><Network size={30}/><div><span className="eyebrow">Selected work</span><h2>Real network work. Clearly represented.</h2><p>We are building out a verified project gallery. Specific client names, locations, photographs and performance results will only be published when they are approved and confirmed.</p></div><Link href="/contact" className="text-link">Work with KIVO <ArrowUpRight/></Link></Reveal></div>
    </section>
  </main>;
}
