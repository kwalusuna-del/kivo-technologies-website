"use client";

import { useState } from "react";
import { Activity, ArrowUpRight, BarChart3, Globe2, LockKeyhole, RefreshCw } from "lucide-react";

type Summary = {
  totals: { pageviews: number; today: number; last7days: number; last30days: number };
  countries: { country_code: string; region: string; city: string; pageviews: number }[];
  pages: { path: string; pageviews: number }[];
  daily: { day: string; pageviews: number }[];
  generatedAt: string;
};

const number = (value: number) => new Intl.NumberFormat("en").format(value || 0);

export default function InsightsPage() {
  const [key, setKey] = useState("");
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load(event?: React.FormEvent) {
    event?.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/analytics/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
        cache: "no-store",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to load analytics.");
      setSummary(data as Summary);
    } catch (cause) {
      setSummary(null);
      setError(cause instanceof Error ? cause.message : "Unable to load analytics.");
    } finally {
      setBusy(false);
    }
  }

  const maxDaily = Math.max(1, ...(summary?.daily.map((item) => item.pageviews) || [1]));

  return (
    <main className="insights-page">
      <section className="insights-shell">
        <div className="insights-topline"><span><Activity size={16}/> KIVO / SITE INTELLIGENCE</span><span>PRIVATE ANALYTICS</span></div>
        <div className="insights-heading">
          <span className="eyebrow">Website performance</span>
          <h1 className="display">Know who’s <span className="red-text">finding you.</span></h1>
          <p>Page views, visitor geography and the pages attracting attention. Location is estimated from the visitor’s network at country or city level.</p>
        </div>

        {!summary ? (
          <form className="insights-access" onSubmit={load}>
            <div className="insights-lock"><LockKeyhole size={22}/></div>
            <h2>Private access</h2>
            <p>Enter the private access key provided by KIVO’s administrator.</p>
            <label htmlFor="insights-key">Access key</label>
            <input id="insights-key" type="password" autoComplete="current-password" value={key} onChange={(event) => setKey(event.target.value)} required/>
            {error && <p className="insights-error" role="alert">{error}</p>}
            <button className="btn" disabled={busy || !key.trim()}>{busy ? "Checking access…" : "Open analytics"} <ArrowUpRight size={16}/></button>
          </form>
        ) : (
          <div className="insights-dashboard">
            <div className="insights-toolbar">
              <span><span className="status-pulse"/> LIVE DATA FROM CLOUDFLARE D1</span>
              <button className="insights-refresh" onClick={() => load()} disabled={busy}><RefreshCw size={14}/> Refresh</button>
            </div>
            <div className="insights-metrics">
              {[
                ["All-time page views", summary.totals.pageviews],
                ["Today", summary.totals.today],
                ["Last 7 days", summary.totals.last7days],
                ["Last 30 days", summary.totals.last30days],
              ].map(([label, value]) => <article className="insights-metric" key={label}><span>{label}</span><strong>{number(Number(value))}</strong></article>)}
            </div>
            <div className="insights-panels">
              <section className="insights-panel">
                <h2><Globe2 size={17}/> Visitor locations <small>Last 30 days</small></h2>
                {summary.countries.length ? summary.countries.map((item, index) => (
                  <div className="insights-location" key={`${item.country_code}-${item.region}-${item.city}-${index}`}>
                    <span className="insights-rank">{String(index + 1).padStart(2, "0")}</span>
                    <span className="insights-location-name"><b>{item.city || item.region || "Location unavailable"}</b><small>{item.country_code}{item.region && item.city ? ` · ${item.region}` : ""}</small></span>
                    <strong>{number(item.pageviews)}</strong>
                  </div>
                )) : <p className="insights-empty">No visitor location data yet. New page views will appear here.</p>}
              </section>
              <section className="insights-panel">
                <h2><BarChart3 size={17}/> Popular pages <small>Last 30 days</small></h2>
                {summary.pages.length ? summary.pages.map((item) => (
                  <div className="insights-page-row" key={item.path}>
                    <span>{item.path}</span><strong>{number(item.pageviews)}</strong>
                  </div>
                )) : <p className="insights-empty">No page views recorded yet.</p>}
              </section>
            </div>
            <section className="insights-panel insights-trend">
              <h2><Activity size={17}/> Daily page views <small>Last 14 days</small></h2>
              <div className="insights-bars">
                {summary.daily.map((item) => <div className="insights-bar-column" key={item.day} title={`${item.day}: ${item.pageviews} page views`}>
                  <strong>{item.pageviews}</strong><span style={{ height: `${Math.max(4, item.pageviews / maxDaily * 100)}%` }}/><small>{item.day.slice(5)}</small>
                </div>)}
              </div>
            </section>
            <p className="insights-footnote">These are page views, not unique people. No IP addresses, names or advertising identifiers are stored. Last updated: {new Date(summary.generatedAt).toLocaleString()}.</p>
            {error && <p className="insights-error" role="alert">{error}</p>}
          </div>
        )}
        <div className="insights-bottom"><span>KIVO TECHNOLOGIES</span><span>BUILDING TOMORROW, TODAY.</span></div>
      </section>
    </main>
  );
}
