CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  submitted_at TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('quick', 'fleet-evaluation', 'eoi')),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  postcode TEXT NOT NULL DEFAULT '',
  company TEXT NOT NULL DEFAULT '',
  fleet_size TEXT NOT NULL DEFAULT '',
  state TEXT NOT NULL DEFAULT '',
  comments TEXT NOT NULL DEFAULT '',
  consented_at TEXT NOT NULL,
  email_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (email_status IN ('pending', 'sent', 'failed'))
);

CREATE INDEX IF NOT EXISTS enquiries_submitted_at_idx
  ON enquiries (submitted_at DESC);
