CREATE TABLE IF NOT EXISTS website_enquiries (
  id TEXT PRIMARY KEY NOT NULL DEFAULT (lower(hex(randomblob(16)))),
  name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 100),
  email TEXT NOT NULL CHECK(length(email) <= 254),
  phone TEXT NOT NULL DEFAULT '' CHECK(length(phone) <= 30),
  company TEXT NOT NULL DEFAULT '' CHECK(length(company) <= 120),
  service TEXT NOT NULL DEFAULT '' CHECK(length(service) <= 100),
  message TEXT NOT NULL CHECK(length(message) BETWEEN 10 AND 4000),
  status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','in_progress','resolved','spam')),
  notification_status TEXT NOT NULL DEFAULT 'pending' CHECK(notification_status IN ('pending','sent','failed')),
  received_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE INDEX IF NOT EXISTS idx_website_enquiries_received_at
  ON website_enquiries(received_at DESC);

CREATE INDEX IF NOT EXISTS idx_website_enquiries_status
  ON website_enquiries(status, received_at DESC);
