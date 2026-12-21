CREATE TABLE IF NOT EXISTS website_pageviews (
  id TEXT PRIMARY KEY NOT NULL DEFAULT (lower(hex(randomblob(16)))),
  path TEXT NOT NULL CHECK(length(path) BETWEEN 1 AND 300 AND substr(path, 1, 1) = '/'),
  referrer_host TEXT NOT NULL DEFAULT '' CHECK(length(referrer_host) <= 255),
  country_code TEXT NOT NULL DEFAULT 'XX' CHECK(length(country_code) <= 8),
  region TEXT NOT NULL DEFAULT '' CHECK(length(region) <= 120),
  city TEXT NOT NULL DEFAULT '' CHECK(length(city) <= 120),
  visited_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE INDEX IF NOT EXISTS idx_website_pageviews_visited_at
  ON website_pageviews(visited_at DESC);
CREATE INDEX IF NOT EXISTS idx_website_pageviews_country
  ON website_pageviews(country_code, visited_at DESC);
CREATE INDEX IF NOT EXISTS idx_website_pageviews_path
  ON website_pageviews(path, visited_at DESC);
