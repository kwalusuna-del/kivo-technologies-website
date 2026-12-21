import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type AnalyticsStatement = {
  bind: (...values: string[]) => {
    first: <T = Record<string, unknown>>() => Promise<T | null>;
    all: <T = Record<string, unknown>>() => Promise<{ results?: T[] }>;
  };
};
type AnalyticsDatabase = { prepare: (sql: string) => AnalyticsStatement };
type AnalyticsEnv = {
  CONTACTS_DB?: AnalyticsDatabase;
  ANALYTICS_DASHBOARD_KEY?: string;
};

export async function POST(request: Request) {
  try {
    const { env } = getCloudflareContext();
    const cloudEnv = env as unknown as AnalyticsEnv;
    const expected = cloudEnv.ANALYTICS_DASHBOARD_KEY;
    const origin = request.headers.get("origin");
    const requestOrigin = new URL(request.url).origin;
    if (origin && origin !== requestOrigin) return NextResponse.json({ error: "Access denied." }, { status: 403 });
    if (!expected) return NextResponse.json({ error: "Analytics access is not configured." }, { status: 503 });

    const raw = await request.text();
    if (raw.length > 1_000) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    const body = JSON.parse(raw) as { key?: unknown };
    const supplied = typeof body.key === "string" ? body.key : "";
    if (supplied.length !== expected.length || supplied !== expected) {
      return NextResponse.json({ error: "Access key not recognised." }, { status: 401 });
    }

    const db = cloudEnv.CONTACTS_DB;
    if (!db) return NextResponse.json({ error: "Analytics database is unavailable." }, { status: 503 });

    const [totals, countries, pages, daily] = await Promise.all([
      db.prepare(`SELECT
        COUNT(*) AS pageviews,
        COALESCE(SUM(CASE WHEN visited_at >= date('now') THEN 1 ELSE 0 END), 0) AS today,
        COALESCE(SUM(CASE WHEN visited_at >= datetime('now', '-7 days') THEN 1 ELSE 0 END), 0) AS last7days,
        COALESCE(SUM(CASE WHEN visited_at >= datetime('now', '-30 days') THEN 1 ELSE 0 END), 0) AS last30days
        FROM website_pageviews`).bind().first(),
      db.prepare(`SELECT country_code, region, city, COUNT(*) AS pageviews
        FROM website_pageviews
        WHERE visited_at >= datetime('now', '-30 days')
        GROUP BY country_code, region, city
        ORDER BY pageviews DESC LIMIT 12`).bind().all(),
      db.prepare(`SELECT path, COUNT(*) AS pageviews
        FROM website_pageviews
        WHERE visited_at >= datetime('now', '-30 days')
        GROUP BY path ORDER BY pageviews DESC LIMIT 10`).bind().all(),
      db.prepare(`SELECT date(visited_at) AS day, COUNT(*) AS pageviews
        FROM website_pageviews
        WHERE visited_at >= date('now', '-13 days')
        GROUP BY date(visited_at) ORDER BY day ASC`).bind().all(),
    ]);

    return NextResponse.json({
      totals: totals || { pageviews: 0, today: 0, last7days: 0, last30days: 0 },
      countries: countries.results || [],
      pages: pages.results || [],
      daily: daily.results || [],
      generatedAt: new Date().toISOString(),
    }, {
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
    });
  } catch {
    return NextResponse.json({ error: "Could not load analytics right now." }, { status: 500 });
  }
}
