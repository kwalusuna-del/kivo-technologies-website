import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { BrandSymbol } from "@/components/brand-symbol";
import { createPageMetadata } from "@/lib/seo";

type ServicePage = {
  title: string;
  intro: string;
  description: string;
  detail: string;
  approach: string;
  bestFor: string;
  items: string[];
};

const data: Record<string, ServicePage> = {
  "digital-solutions": {
    title: "Digital & Web Solutions",
    intro: "Digital experiences and software shaped around the people who use them.",
    description: "Plan and build professional websites, web applications and custom digital tools with KIVO Technologies in Kenya. We focus on clear user experiences, responsive design and solutions shaped around your business goals.",
    detail: "Your website or application is often where customers first experience your organisation. We help you create a clear, credible digital presence and useful online tools that make information easier to find, services easier to access and everyday tasks easier to complete. Work can range from a focused business website to a more tailored web application, depending on the problem you need to solve.",
    approach: "We begin by understanding your audience, objectives, content and essential functionality. From there, we plan the structure, design the experience and develop for modern screens and devices. We pay attention to accessibility, performance, search-friendly page structure and maintainability, then test the important user journeys before handover.",
    bestFor: "This service is useful for organisations establishing an online presence, businesses improving an existing website, and teams that need a customer portal, internal web tool or a more efficient digital process.",
    items: ["Website design and development", "Web applications and portals", "E-commerce experiences", "Custom software and automation"]
  },
  "business-systems": {
    title: "Business Technology & Systems",
    intro: "Bring more clarity and control to everyday business operations.",
    description: "Improve business operations with practical POS, inventory, management and workflow systems. KIVO Technologies helps Kenyan organisations select, configure and connect tools around the way their teams work.",
    detail: "Sales, stock, customer records and daily tasks can become difficult to manage when information is spread across disconnected tools or manual processes. We help identify where a suitable business system can improve visibility, consistency and control. The right solution should fit the size of your operation and the way staff actually use it, rather than adding unnecessary complexity.",
    approach: "We map the process first: what information is captured, who needs it, which steps are repeated and what managers need to see. We then recommend a practical system, configure the relevant workflows and help connect related tools where appropriate. Training and a considered handover help staff understand the new process and use it confidently.",
    bestFor: "Retailers, service providers, growing businesses and organisations that want better oversight of sales, inventory, operational records or repeatable internal workflows can benefit from this work.",
    items: ["Point-of-sale solutions", "Inventory and stock management", "Business management tools", "System integration and workflow automation"]
  },
  "it-support": {
    title: "IT & Technical Services",
    intro: "Practical technical help for the systems your team relies on.",
    description: "Get practical IT support, computer maintenance, infrastructure setup and technical troubleshooting for your business. KIVO Technologies helps keep workplace devices and systems dependable.",
    detail: "Technology should support the work your team needs to do. When computers, office equipment or essential systems are unreliable, productivity and service can suffer. We provide practical technical assistance to help organisations set up equipment, resolve common issues and maintain a more dependable IT environment. We focus on understanding the cause of a problem and explaining the available next steps clearly.",
    approach: "Support starts with understanding the symptoms, affected devices and business impact. We assess the environment, troubleshoot methodically and recommend an appropriate fix or improvement. For setup and maintenance work, we consider device readiness, connectivity, updates, security basics and clear documentation so that the result is easier to support over time.",
    bestFor: "Small offices, growing teams and organisations that need assistance with computer setup, routine maintenance, infrastructure changes or troubleshooting across their day-to-day technology.",
    items: ["Computer setup and maintenance", "IT infrastructure support", "Network installation and configuration", "Technical troubleshooting"]
  },
  "networking": {
    title: "Connectivity & Networking",
    intro: "Thoughtful network infrastructure for dependable connections.",
    description: "Design, deploy and troubleshoot wired, wireless and fibre-optic networks in Kenya. KIVO Technologies helps businesses connect users, devices and locations with infrastructure planned for reliability.",
    detail: "A dependable network is essential for communication, cloud services, business applications and the devices people use every day. We help plan and implement network infrastructure with attention to coverage, capacity, physical layout and the needs of each site. Whether you are connecting a small office or improving an existing installation, a clear design makes the network easier to operate and expand.",
    approach: "We consider the site, number of users, applications, distances and available infrastructure before recommending an approach. Work may include structured cabling, wireless coverage, fibre-optic links, routing and switching configuration, testing and troubleshooting. We aim for a solution that is documented, practical to maintain and appropriate to the actual requirements.",
    bestFor: "Businesses setting up a new office, improving Wi-Fi coverage, connecting separate work areas, extending fibre infrastructure or resolving recurring network performance and connectivity problems.",
    items: ["Network design and deployment", "Wireless networking", "Fibre-optic infrastructure", "Network management and troubleshooting"]
  },
  "digital-support": {
    title: "Digital Business Support",
    intro: "Approachable help to navigate essential digital services.",
    description: "Get practical guidance with digital documentation, online business services and technology adoption. KIVO Technologies helps individuals and organisations navigate everyday digital tasks in Kenya.",
    detail: "Online platforms and digital processes can be confusing when requirements are unfamiliar or information is difficult to organise. We provide approachable guidance to help people understand common digital tasks, prepare information and use relevant online services more confidently. We explain the process and help with practical technology steps while keeping decisions and approvals with the appropriate account holder or official provider.",
    approach: "We first clarify the task, the official platform involved and the information required. We can then guide you through the relevant digital steps, help organise documents and explain common technical issues. Where a service is regulated or controlled by a government agency or another provider, its official rules, eligibility checks and final decisions continue to apply.",
    bestFor: "Individuals, entrepreneurs and small organisations that need help understanding online business services, preparing digital documents or becoming more confident with everyday technology.",
    items: ["KRA return assistance and guidance", "Digital documentation support", "Online business service assistance", "Technology consulting"]
  }
};

export function generateStaticParams() {
  return Object.keys(data).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = data[slug];
  return createPageMetadata(
    item?.title || "Services",
    item?.description || "Explore practical technology services from KIVO Technologies in Kenya.",
    `/services/${slug}`
  );
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = data[slug];
  if (!item) notFound();

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">KIVO services</span>
          <h1 className="display">
            {item.title.split(" ").slice(0, -1).join(" ")}
            <br />
            <span className="red-text">{item.title.split(" ").slice(-1)}</span>
          </h1>
          <p>{item.intro}</p>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <h2 className="display" style={{ fontSize: 38 }}>Technology that works for the way you work.</h2>
            <p className="muted" style={{ lineHeight: 1.9 }}>{item.detail}</p>
            <h2 className="display" style={{ fontSize: 27, marginTop: 30 }}>A practical approach</h2>
            <p className="muted" style={{ lineHeight: 1.9 }}>{item.approach}</p>
            <h2 className="display" style={{ fontSize: 27, marginTop: 30 }}>Who this helps</h2>
            <p className="muted" style={{ lineHeight: 1.9 }}>{item.bestFor}</p>
            <h2 className="display" style={{ fontSize: 27, marginTop: 30 }}>What we can help with</h2>
            <ul className="check-list">{item.items.map((entry) => <li key={entry}><Check />{entry}</li>)}</ul>
            <Link href="/contact" className="btn">Discuss your requirements <ArrowUpRight /></Link>
          </div>
          <div className="visual-panel">
            <BrandSymbol className="manifesto-symbol" />
            <span className="visual-caption">KIVO TECHNOLOGIES / SOLUTIONS</span>
          </div>
        </div>
      </section>
    </main>
  );
}
