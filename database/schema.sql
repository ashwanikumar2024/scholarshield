-- ScholarShield PostgreSQL Schema
-- Run this in pgAdmin 4 Query Tool (or let the app auto-create the tables)

-- 1. Registered student accounts
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(180) UNIQUE NOT NULL,
  college VARCHAR(180),
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_login_at TIMESTAMPTZ
);

-- 2. Audit log of every Sign Up, Login Success, and Failed Login attempt
CREATE TABLE IF NOT EXISTS login_logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  email VARCHAR(180) NOT NULL,
  action VARCHAR(30) NOT NULL,
  status VARCHAR(20) NOT NULL,
  user_agent TEXT,
  logged_in_at TIMESTAMPTZ DEFAULT NOW()
);

-- Helpful queries for presenting login data in pgAdmin 4:
-- View all registered users:
-- SELECT id, full_name, email, college, created_at, last_login_at FROM users ORDER BY id DESC;

-- View recent login activity:
-- SELECT id, user_id, email, action, status, logged_in_at FROM login_logs ORDER BY logged_in_at DESC;
