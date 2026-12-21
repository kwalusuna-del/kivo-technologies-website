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

const allowedOrigins = new Set([
  "https://kivotechnologies.co.ke",
  "https://www.kivotechnologies.co.ke",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin && !allowedOrigins.has(origin)) {
      return NextResponse.json({ error: "This request could not be accepted." }, { status: 403 });
    }

    if (!request.headers.get("content-type")?.includes("application/json")) {
      return NextResponse.json({ error: "Please submit the form using the website." }, { status: 415 });
    }

    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > 12_000) {
      return NextResponse.json({ error: "Your message is too large. Please shorten it and try again." }, { status: 413 });
    }

    const body = await request.json() as Record<string, unknown>;
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "").trim();
    const service = String(body.service || "").trim();
    const message = String(body.message || "").trim();

    // Honeypot: silently accept bots without storing their submissions.
    if (String(body.website || "").trim()) {
      return NextResponse.json({ ok: true });
    }

    if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        email.length > 254 || phone.length > 30 || company.length > 120 ||
        service.length > 100 || message.length < 10 || message.length > 4000) {
      return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });
    }

    const { env } = getCloudflareContext();
    const db = (env as unknown as { CONTACTS_DB?: ContactDatabase }).CONTACTS_DB;
    if (!db) {
      return NextResponse.json({ error: "The enquiry service is temporarily unavailable. Please try again shortly." }, { status: 503 });
    }

    await db.prepare(
      `INSERT INTO website_enquiries (name, email, phone, company, service, message)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(name, email, phone, company, service, message).run();

    return NextResponse.json({ ok: true, message: "Your enquiry has been securely recorded." }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not record your enquiry just now. Please try again." }, { status: 500 });
  }
}
