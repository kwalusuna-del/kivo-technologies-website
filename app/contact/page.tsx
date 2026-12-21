"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { NetworkMotion } from "@/components/network-motion";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [notificationSent, setNotificationSent] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");
      setNotificationSent(result.notificationSent !== false);
      setSent(true);
      form.reset();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <section className="page-hero contact-hero">
        <div className="container contact-hero-layout">
          <div>
            <span className="eyebrow">Start a conversation</span>
            <h1 className="display">Let’s talk about<br/><span className="red-text">what’s possible.</span></h1>
            <p>Tell us what you are working on, what needs to improve or where you would like to go next. We’ll take it from there.</p>
            <div className="contact-hero-proof"><span className="status-pulse"/> CONNECT WITH KIVO <i/> SOFTWARE · NETWORKS · SYSTEMS</div>
          </div>
          <div className="contact-network-stage"><NetworkMotion/></div>
        </div>
      </section>

      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">Get in touch</span>
            <h2 className="display" style={{ fontSize: "2.8rem", margin: "18px 0" }}>We’re listening.</h2>
            <p className="muted" style={{ lineHeight: 1.9 }}>Use the form to share a little about your needs. Your message is delivered to the KIVO team, not to another customer. We’ll respond using the email address you provide.</p>
            <div style={{ display: "grid", gap: 22, marginTop: 35 }}>
              <div style={{ display: "flex", gap: 14 }}>
                <div className="card-icon" style={{ margin: 0 }}><MessageCircle/></div>
                <div><b>Project enquiries</b><p className="muted" style={{ fontSize: 13, margin: "6px 0" }}>For new ideas, service questions and quotes.</p></div>
              </div>
              <div style={{ display: "flex", gap: 14 }}>
                <div className="card-icon" style={{ margin: 0 }}><Mail/></div>
                <div><b>Email KIVO directly</b><p className="muted" style={{ fontSize: 13, margin: "6px 0" }}><a href="mailto:info@kivotechnologies.co.ke" style={{ color: "#ef777e" }}>info@kivotechnologies.co.ke</a></p></div>
              </div>
              <div style={{ display: "flex", gap: 14 }}>
                <div className="card-icon" style={{ margin: 0 }}><ShieldCheck/></div>
                <div><b>Private and purposeful</b><p className="muted" style={{ fontSize: 13, margin: "6px 0" }}>Your details are used to respond to your enquiry.</p></div>
              </div>
            </div>
          </div>

          <div className="service-card contact-form-card">
            <h3 style={{ fontSize: 22, marginBottom: 22 }}>Send a message to KIVO</h3>
            {sent ? (
              <div role="status">
                <span className="eyebrow">Message received</span>
                <h3>{notificationSent ? "Your enquiry is with KIVO." : "Your enquiry has been recorded."}</h3>
                <p className="muted">{notificationSent ? "The KIVO team has been notified. We’ll use the email address you provided to respond." : "Your enquiry is safely recorded, but the email alert could not be confirmed. Please also email info@kivotechnologies.co.ke if your request is urgent."}</p>
                <button className="btn btn-outline" onClick={() => setSent(false)}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={submit} className="form-grid">
                <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off"/>
                </div>
                <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" required maxLength={100}/></div>
                <div className="field"><label htmlFor="email">Email address *</label><input id="email" name="email" type="email" required maxLength={254}/></div>
                <div className="field"><label htmlFor="phone">Phone number</label><input id="phone" name="phone" type="tel" maxLength={30}/></div>
                <div className="field"><label htmlFor="company">Company</label><input id="company" name="company" maxLength={120}/></div>
                <div className="field full"><label htmlFor="service">What can we help with?</label><select id="service" name="service" defaultValue=""><option value="">Select a service</option>{["Digital & Web Solutions","Business Technology","IT & Technical Services","Connectivity & Networking","Digital Business Support","Other"].map((item) => <option key={item}>{item}</option>)}</select></div>
                <div className="field full"><label htmlFor="message">Your message *</label><textarea id="message" name="message" required minLength={10} maxLength={4000}/></div>
                <div className="field full">
                  <button className="btn" disabled={busy}>{busy ? "Sending…" : "Send message"} <ArrowUpRight/></button>
                  {error && <p role="alert" style={{ color: "#ff8585" }}>{error}</p>}
                  <p className="form-note">Your information will only be used to respond to this enquiry. See our <a href="/privacy" style={{ textDecoration: "underline" }}>privacy policy</a>.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
