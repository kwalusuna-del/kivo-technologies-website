"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [["Home","/"],["About","/about"],["Services","/services"],["Solutions","/solutions"],["Projects","/projects"],["Contact","/contact"]] as const;
export function SiteHeader() {
  const [open,setOpen] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  useEffect(()=>{const fn=()=>setScrolled(window.scrollY>24);fn();window.addEventListener("scroll",fn);return()=>window.removeEventListener("scroll",fn)},[]);
  return <header className={`nav ${scrolled?"scrolled":""}`}><div className="container nav-inner"><Link href="/" className="brand" onClick={()=>setOpen(false)}><img className="brand-logo" src="/kivo-logo.svg" alt="KIVO Technologies" /><span><span className="brand-name">KIVO</span><span className="brand-sub">TECHNOLOGIES</span></span></Link><button className="mobile-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav className={`nav-links ${open?"open":""}`} aria-label="Main navigation">{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<Link className="nav-cta" href="/quote" onClick={()=>setOpen(false)}>Get a Quote <ArrowUpRight size={14}/></Link></nav></div></header>;
}
