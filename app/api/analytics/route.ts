import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type AnalyticsDatabase = {
  prepare: (sql: string) => {
    bind: (...values: string[]) => { run: () => Promise<unknown> };
  };
};
type EdgeRequest = Request & {
  cf?: { country?: string; city?: string; region?: string };
};
type AnalyticsEnv = { CONTACTS_DB?: AnalyticsDatabase };

const allowedOrigins = new Set([
  "https://kivotechnologies.co.ke",
  "https://www.kivotechnologies.co.ke",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    const requestOrigin = new URL(request.url).origin;
    if (origin && origin !== requestOrigin && !allowedOrigins.has(origin)) {
      return NextResponse.json({ ok: false }, { status: 403 });
    }
    if (!request.headers.get("content-type")?.includes("application/json")) {
      return NextResponse.json({ ok: false }, { status: 415 });
    }

    const raw = await request.text();
    if (raw.length > 2_000) return NextResponse.json({ ok: false }, { status: 413 });
    const body = JSON.parse(raw) as { path?: unknown; referrer?: unknown };
    const path = typeof body.path === "string" ? body.path.trim() : "";
    if (!path.startsWith("/") || path.startsWith("//") || path.length > 300 ||
        path.startsWith("/api/") || path === "/insights") {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    let referrerHost = "";
    if (typeof body.referrer === "string" && body.referrer.length <= 1_000) {
      try {
        const referrer = new URL(body.referrer);
        if (referrer.protocol === "https:" || referrer.protocol === "http:") {
          referrerHost = referrer.hostname.slice(0, 255);
        }
      } catch { /* Ignore malformed referrers. */ }
    }

    const edge = request as EdgeRequest;
    const country = (edge.cf?.country || request.headers.get("cf-ipcountry") || "XX")
      .toUpperCase().slice(0, 8);
    const city = (edge.cf?.city || "").slice(0, 120);
    const region = (edge.cf?.region || "").slice(0, 120);
    const { env } = getCloudflareContext();
    const db = (env as unknown as AnalyticsEnv).CONTACTS_DB;
    if (!db) return NextResponse.json({ ok: false }, { status: 503 });

    await db.prepare(
      "INSERT INTO website_pageviews (path, referrer_host, country_code, region, city) VALUES (?, ?, ?, ?, ?)"
    ).bind(path, referrerHost, country, region, city).run();

    return NextResponse.json({ ok: true }, { status: 202 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
