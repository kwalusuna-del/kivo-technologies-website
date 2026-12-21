import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, Network, MonitorCog, Workflow, BriefcaseBusiness, Check, ShieldCheck, Lightbulb, Layers3, Globe2, MoveUpRight } from "lucide-react";
import { SectionTitle } from "@/components/section-title";
import { Reveal } from "@/components/reveal";

const services=[
  {icon:Code2,title:"Digital & Web Solutions",desc:"Purpose-built websites, web applications and digital platforms that make your next idea useful, visible and ready to grow.",href:"/services/digital-solutions",number:"01"},
  {icon:BriefcaseBusiness,title:"Business Technology",desc:"Connected business systems, POS, inventory and workflow tools that help teams work with clarity and control.",href:"/services/business-systems",number:"02"},
  {icon:MonitorCog,title:"IT & Technical Services",desc:"Practical technical support, computer maintenance and dependable IT infrastructure for everyday operations.",href:"/services/it-support",number:"03"},
  {icon:Network,title:"Connectivity & Networking",desc:"Thoughtfully designed networks, wireless deployments and fibre infrastructure that keep people and operations connected.",href:"/services/networking",number:"04"},
  {icon:Workflow,title:"Digital Business Support",desc:"Guidance and hands-on assistance with digital documentation, online business services and technology adoption.",href:"/services/digital-support",number:"05"},
  {icon:Layers3,title:"Systems Integration",desc:"Bring tools and processes together with integrations and automation that reduce repetitive work.",href:"/services/business-systems",number:"06"}
];
const steps=[["01","Discover","We listen, ask the right questions and understand the people, processes and goals behind the challenge."],["02","Strategize","We shape a practical direction, scope and solution around what matters most."],["03","Design","We create clear, considered experiences and systems that are useful and intuitive."],["04","Develop","We build, configure and test with care, keeping quality and usability in focus."],["05","Deliver","We hand over thoughtfully and remain available to support the next steps."]];

export const metadata: import("next").Metadata = { title: "Technology Solutions for Businesses in Kenya", description: "Discover KIVO Technologies — software development, business systems, IT support and networking solutions that help Kenyan businesses move forward.", alternates: { canonical: "/" } };

export default function Home(){
  return <main className="site-shell">
    <section className="hero hero-reimagined">
      <div className="hero-grid-glow" aria-hidden="true"/>
      <div className="container hero-layout">
        <Reveal className="hero-content" distance={34}>
          <span className="eyebrow">Knowledge · Innovation · Vision · Opportunities</span>
          <h1 className="display">We make technology <span>move you forward.</span></h1>
          <p className="hero-copy">From intelligent software to dependable connectivity, we bring the ideas, systems and infrastructure behind better business.</p>
          <div className="hero-actions">
            <Link href="/contact" className="btn">Start a conversation <ArrowUpRight/></Link>
            <Link href="/services" className="btn btn-outline">Explore what we do <ArrowRight/></Link>
          </div>
          <div className="hero-proof"><span className="proof-line"/><span>BUILDING TOMORROW, TODAY.</span><span className="proof-dot"/> <span>KENYA · WORKING EVERYWHERE</span></div>
        </Reveal>
        <Reveal className="hero-visual" distance={42} delay={0.16}>
          <div className="visual-topline"><span>THE KIVO ECOSYSTEM</span><span>01 — 04</span></div>
          <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/>
          <div className="visual-monogram">K<span>.</span></div>
          <div className="visual-caption-main">Ideas into<br/><em>impact.</em></div>
          <div className="visual-chip chip-one"><span className="chip-index">01</span><span>SOFTWARE & DIGITAL</span><MoveUpRight/></div>
          <div className="visual-chip chip-two"><span className="chip-index">02</span><span>BUSINESS SYSTEMS</span><MoveUpRight/></div>
          <div className="visual-chip chip-three"><span className="chip-index">03</span><span>NETWORKS & CONNECTIVITY</span><MoveUpRight/></div>
          <div className="visual-chip chip-four"><span className="chip-index">04</span><span>IT INFRASTRUCTURE</span><MoveUpRight/></div>
          <div className="visual-coordinate">KIVO / TECHNOLOGIES / EST. IN POSSIBILITY</div>
        </Reveal>
      </div>
      <div className="hero-bottom container"><span>Technology · People · Possibility</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
    <Reveal className="trust-strip" distance={12}><div className="container trust-inner"><span><i/>Customer-first thinking</span><span><i/>Practical technology</span><span><i/>Connected solutions</span><span><i/>Built around your goals</span></div></Reveal>
    <section className="section"><div className="container"><SectionTitle eyebrow="What we do" title="One partner. Connected capabilities." description="From the first idea to the systems that keep your business moving, KIVO brings digital, technical and connectivity capabilities together."/><Reveal className="grid-3">{services.map(({icon:Icon,title,desc,href,number})=><article className="service-card" key={number}><div className="service-card-top"><span>{number} / 06</span><div className="card-icon"><Icon/></div></div><h3>{title}</h3><p>{desc}</p><Link href={href} className="text-link">Explore service <ArrowRight/></Link></article>)}</Reveal></div></section>
    <section className="section manifesto-section"><Reveal className="container split" distance={32}><div className="visual-panel"><span className="visual-k">K</span><span className="visual-caption">KNOWLEDGE / INNOVATION / VISION / OPPORTUNITIES</span><span className="manifesto-ring"/></div><div><span className="eyebrow">A better way forward</span><h2 className="display manifesto-heading">Good technology should make life <span className="red-text">simpler.</span></h2><p className="muted manifesto-copy">We believe technology should simplify life, empower businesses and create opportunities. KIVO brings a customer-first mindset to digital products, business systems, IT services and connectivity — focusing on solutions that make a meaningful difference.</p><ul className="check-list"><li><Check/>Solutions shaped around real needs, not one-size-fits-all packages.</li><li><Check/>A practical mix of software, systems and technical expertise.</li><li><Check/>A relationship focused on progress, clarity and long-term value.</li></ul><Link href="/about" className="btn btn-outline">Discover KIVO <ArrowUpRight/></Link></div></Reveal></section>
    <section className="section"><div className="container"><SectionTitle eyebrow="Who we help" title="Technology for every next step." description="Whether you are starting out, improving operations or connecting teams and locations, the right technology can unlock new possibilities."/><Reveal className="grid-3">{[{icon:Lightbulb,title:"Small businesses",desc:"Build a strong digital foundation, simplify daily tasks and reach customers with confidence."},{icon:Layers3,title:"Growing businesses",desc:"Connect processes, improve visibility and scale systems as your operations evolve."},{icon:ShieldCheck,title:"Institutions & teams",desc:"Support people with dependable infrastructure, useful tools and connected workflows."}].map(({icon:Icon,title,desc})=><article className="feature-card" key={title}><div className="card-icon"><Icon/></div><h3>{title}</h3><p>{desc}</p></article>)}</Reveal></div></section>
    <section className="section process-section"><div className="container"><SectionTitle eyebrow="How we work" title="Clear thinking. Thoughtful execution." description="A clear, collaborative process keeps the work focused and the outcome grounded in your goals."/><Reveal className="process">{steps.map(([n,title,desc])=><div className="process-step" key={n}><b>{n}</b><h3>{title}</h3><p>{desc}</p></div>)}</Reveal></div></section>
    <section className="section"><div className="container"><Reveal className="cta-band"><div><span className="eyebrow">Your next step starts here</span><h2>Let’s build something<br/>that matters.</h2><p>Have an idea, a challenge or a business that needs better technology? Let’s make it happen.</p></div><div className="cta-actions"><Link href="/quote" className="btn">Start a project <ArrowUpRight/></Link><Link href="/contact" className="btn btn-outline">Contact KIVO</Link></div></Reveal></div></section>
  </main>;
}
