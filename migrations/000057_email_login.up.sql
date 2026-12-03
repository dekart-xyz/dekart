CREATE TABLE IF NOT EXISTS email_login_sends (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_email_login_sends_email_created_at ON email_login_sends (email, created_at DESC);
CREATE TABLE IF NOT EXISTS email_sessions (
    token_hash TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_email_sessions_email ON email_sessions (email);
CREATE INDEX IF NOT EXISTS idx_email_sessions_expires_at ON email_sessions (expires_at);
