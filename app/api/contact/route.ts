import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ContactDatabase = {
  prepare: (sql: string) => {
    bind: (...values: (string | number | null)[]) => {
      run: () => Promise<unknown>;
    };
  };
};
type ContactEmailBinding = {
  send: (message: { from: string; to: string; replyTo?: string; subject: string; text: string; html: string }) => Promise<{ messageId?: string }>;
};
type ContactEnv = {
  CONTACTS_DB?: ContactDatabase;
  CONTACT_EMAIL?: ContactEmailBinding;
  CONTACT_EMAIL_TO?: string;
};

const allowedOrigins = new Set([
  "https://kivotechnologies.co.ke",
  "https://www.kivotechnologies.co.ke",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character] || character);
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    const requestOrigin = new URL(request.url).origin;
    if (origin && origin !== requestOrigin && !allowedOrigins.has(origin)) {
      return NextResponse.json({ error: "This request could not be accepted." }, { status: 403 });
    }
    if (!request.headers.get("content-type")?.includes("application/json")) {
      return NextResponse.json({ error: "Please submit the form using the website." }, { status: 415 });
    }
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > 12_000) {
      return NextResponse.json({ error: "Your message is too large. Please shorten it and try again." }, { status: 413 });
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 12_000) {
      return NextResponse.json({ error: "Your message is too large. Please shorten it and try again." }, { status: 413 });
    }
    let body: Record<string, unknown>;
    try { body = JSON.parse(rawBody) as Record<string, unknown>; }
    catch { return NextResponse.json({ error: "Invalid form data. Please try again." }, { status: 400 }); }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid form data. Please try again." }, { status: 400 });
    }
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "").trim();
    const service = String(body.service || "").trim();
    const message = String(body.message || "").trim();

    // Silently accept bot submissions without storing them.
    if (String(body.website || "").trim()) return NextResponse.json({ ok: true });

    if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        email.length > 254 || phone.length > 30 || company.length > 120 ||
        service.length > 100 || message.length < 10 || message.length > 4000) {
      return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });
    }

    const { env } = getCloudflareContext();
    const cloudEnv = env as unknown as ContactEnv;
    const db = cloudEnv.CONTACTS_DB;
    if (!db) {
      return NextResponse.json({ error: "The enquiry service is temporarily unavailable. Please try again shortly." }, { status: 503 });
    }

    const enquiryId = crypto.randomUUID();
    await db.prepare(
      `INSERT INTO website_enquiries (id, name, email, phone, company, service, message, notification_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`
    ).bind(enquiryId, name, email, phone, company, service, message).run();

    let notificationSent = false;
    if (cloudEnv.CONTACT_EMAIL && cloudEnv.CONTACT_EMAIL_TO) {
      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safePhone = escapeHtml(phone || "Not provided");
      const safeCompany = escapeHtml(company || "Not provided");
      const safeService = escapeHtml(service || "Not specified");
      const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");
      try {
        await cloudEnv.CONTACT_EMAIL.send({
          from: "info@kivotechnologies.co.ke",
          to: cloudEnv.CONTACT_EMAIL_TO,
          replyTo: email,
          subject: `New KIVO website enquiry — ${name.replace(/[\\r\\n]+/g, " ").slice(0, 70)}`,
          text: [
            "New website enquiry received by KIVO Technologies",
            `Reply directly to: ${email}`,
            `Name: ${name}`, `Email: ${email}`, `Phone: ${phone || "Not provided"}`,
            `Company: ${company || "Not provided"}`, `Service: ${service || "Not specified"}`, "", message,
            "", `Enquiry reference: ${enquiryId}`,
          ].join("\n"),
          html: `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#171717"><div style="background:#0b0b0f;color:#fff;padding:24px 28px;border-bottom:4px solid #b5121b"><div style="font-size:12px;letter-spacing:4px;color:#f28a91">KIVO TECHNOLOGIES</div><h1 style="font-size:24px;margin:12px 0 0">New website enquiry</h1></div><div style="padding:26px 28px;background:#f7f7f8"><p><b>Name:</b> ${safeName}</p><p><b>Email / reply-to:</b> ${safeEmail}</p><p><b>Phone:</b> ${safePhone}</p><p><b>Company:</b> ${safeCompany}</p><p><b>Service:</b> ${safeService}</p><hr style="border:0;border-top:1px solid #ddd;margin:22px 0"/><p style="font-weight:bold">Message</p><p style="line-height:1.7">${safeMessage}</p><p style="font-size:11px;color:#777;margin-top:28px">Reference: ${enquiryId}</p></div></div>`,
        });
        notificationSent = true;
      } catch {
        notificationSent = false;
      }
    }

    await db.prepare("UPDATE website_enquiries SET notification_status = ? WHERE id = ?")
      .bind(notificationSent ? "sent" : "failed", enquiryId).run();

    return NextResponse.json({ ok: true, notificationSent }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not record your enquiry just now. Please try again." }, { status: 500 });
  }
}
