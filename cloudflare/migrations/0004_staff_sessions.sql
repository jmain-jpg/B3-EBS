CREATE TABLE IF NOT EXISTS staff_sessions (
  token_hash TEXT PRIMARY KEY,
  staff_id TEXT NOT NULL,
  credential_version TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_staff_sessions_expires ON staff_sessions(expires_at);

CREATE TABLE IF NOT EXISTS staff_login_attempts (
  bucket TEXT NOT NULL,
  period INTEGER NOT NULL,
  attempts INTEGER NOT NULL,
  PRIMARY KEY (bucket, period)
);

CREATE INDEX IF NOT EXISTS idx_staff_login_attempts_period ON staff_login_attempts(period);
