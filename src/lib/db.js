import { Pool } from "pg";

const globalForPg = globalThis;

function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set in .env.local");
  }

  if (!globalForPg.__pgPool) {
    globalForPg.__pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }

  return globalForPg.__pgPool;
}

// Auto-create users and login_logs tables on first request if they do not exist
export async function ensureAuthTables() {
  if (globalForPg.__dbInitialized) return;

  const pool = getPool();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(120) NOT NULL,
      email VARCHAR(180) UNIQUE NOT NULL,
      college VARCHAR(180),
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      last_login_at TIMESTAMPTZ
    );

    CREATE TABLE IF NOT EXISTS login_logs (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      email VARCHAR(180) NOT NULL,
      action VARCHAR(30) NOT NULL,
      status VARCHAR(20) NOT NULL,
      user_agent TEXT,
      logged_in_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS saved_scholarships (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      scholarship_id VARCHAR(50) NOT NULL,
      scholarship_data JSONB NOT NULL,
      saved_at TIMESTAMPTZ DEFAULT NOW(),
      UNIQUE (user_id, scholarship_id)
    );
  `);

  globalForPg.__dbInitialized = true;
}

export async function query(text, params) {
  await ensureAuthTables();
  return getPool().query(text, params);
}
