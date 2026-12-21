"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandSymbol } from "@/components/brand-symbol";

const links = [["Home","/"],["About","/about"],["Services","/services"],["Solutions","/solutions"],["Projects","/projects"],["Contact","/contact"]] as const;
export function SiteHeader() {
  const [open,setOpen] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  useEffect(()=>{const fn=()=>setScrolled(window.scrollY>24);fn();window.addEventListener("scroll",fn);return()=>window.removeEventListener("scroll",fn)},[]);
  return <header className={`nav ${scrolled?"scrolled":""}`}><div className="container nav-inner"><Link href="/" className="brand" aria-label="KIVO Technologies home" onClick={()=>setOpen(false)}><BrandSymbol className="brand-symbol"/><span className="brand-wordmark">KIVO<span>TECHNOLOGIES</span></span></Link><button className="mobile-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav className={`nav-links ${open?"open":""}`} aria-label="Main navigation">{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<Link className="nav-cta" href="/quote" onClick={()=>setOpen(false)}>Get a Quote <ArrowUpRight size={14}/></Link></nav></div></header>;
}
