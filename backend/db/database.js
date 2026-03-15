// db/database.js
// sql.js wrapper — pure JavaScript SQLite, no Python/C++ build tools needed
// Database is saved to a .bin file on disk so data persists between restarts

const path = require('path');
const fs   = require('fs');
require('dotenv').config();

const DB_PATH = path.resolve(process.env.DB_PATH || './db/skillbridge.bin');

let SQL;   // sql.js module (loaded async once)
let db;    // the active Database instance

// ── Save DB to disk ───────────────────────────────────────────────────────────
function persistDB() {
  if (!db) return;
  const data = db.export();          // returns Uint8Array
  const buf  = Buffer.from(data);
  fs.writeFileSync(DB_PATH, buf);
}

// ── Initialize (call once at startup, returns the db instance) ────────────────
async function initDB() {
  if (db) return db;

  // Lazy-load sql.js (it ships a WASM binary — first load takes ~1s)
  SQL = await require('sql.js')();

  // Load existing DB file if it exists, otherwise start fresh
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
    console.log('✅ Loaded existing database from', DB_PATH);
  } else {
    db = new SQL.Database();
    console.log('✅ Created new database at', DB_PATH);
  }

  // Enable foreign keys
  db.run('PRAGMA foreign_keys = ON;');

  // ── Create Tables ────────────────────────────────────────────────────────────

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      email         TEXT    NOT NULL UNIQUE,
      password_hash TEXT    NOT NULL,
      role          TEXT    NOT NULL CHECK(role IN ('candidate','recruiter')),
      name          TEXT    NOT NULL,
      created_at    TEXT    DEFAULT (datetime('now')),
      updated_at    TEXT    DEFAULT (datetime('now'))
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS candidate_profiles (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id       INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      phone         TEXT,
      defence_id    TEXT    UNIQUE,
      state         TEXT,
      education     TEXT,
      branch        TEXT    CHECK(branch IN ('Army','Navy','AirForce')),
      trade_role    TEXT,
      years_service INTEGER DEFAULT 4,
      role_data_key TEXT    DEFAULT 'Infantry',
      doc_name      TEXT,
      doc_path      TEXT,
      is_verified   INTEGER DEFAULT 0,
      created_at    TEXT    DEFAULT (datetime('now')),
      updated_at    TEXT    DEFAULT (datetime('now'))
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS skills (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      candidate_id  INTEGER NOT NULL REFERENCES candidate_profiles(id) ON DELETE CASCADE,
      skill_name    TEXT    NOT NULL,
      skill_type    TEXT    CHECK(skill_type IN ('military','civilian'))
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS recruiter_profiles (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id       INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      company_name  TEXT,
      designation   TEXT,
      phone         TEXT,
      created_at    TEXT    DEFAULT (datetime('now'))
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS hire_offers (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      recruiter_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      candidate_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status        TEXT    DEFAULT 'pending' CHECK(status IN ('pending','accepted','rejected')),
      message       TEXT,
      sent_at       TEXT    DEFAULT (datetime('now')),
      updated_at    TEXT    DEFAULT (datetime('now'))
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS saved_candidates (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      recruiter_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      candidate_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      saved_at      TEXT    DEFAULT (datetime('now')),
      UNIQUE(recruiter_id, candidate_id)
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS refresh_tokens (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id       INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token         TEXT    NOT NULL UNIQUE,
      expires_at    TEXT    NOT NULL,
      created_at    TEXT    DEFAULT (datetime('now'))
    );
  `);

  // Save initial schema to disk
  persistDB();

  return db;
}

// ── Helper query functions (mimic better-sqlite3's synchronous API) ───────────

/**
 * Run a statement that doesn't return rows (INSERT / UPDATE / DELETE / CREATE)
 * Returns { lastInsertRowid, changes }
 */
function run(sql, params = []) {
  db.run(sql, params);
  const meta = db.exec('SELECT last_insert_rowid() as id, changes() as changes');
  const row  = meta[0]?.values[0] ?? [0, 0];
  persistDB();
  return { lastInsertRowid: row[0], changes: row[1] };
}

/**
 * Return one row as a plain object, or undefined
 */
function get(sql, params = []) {
  const result = db.exec(sql, params);
  if (!result[0]) return undefined;
  const { columns, values } = result[0];
  if (!values[0]) return undefined;
  return Object.fromEntries(columns.map((col, i) => [col, values[0][i]]));
}

/**
 * Return all matching rows as an array of plain objects
 */
function all(sql, params = []) {
  const result = db.exec(sql, params);
  if (!result[0]) return [];
  const { columns, values } = result[0];
  return values.map(row => Object.fromEntries(columns.map((col, i) => [col, row[i]])));
}

module.exports = { initDB, run, get, all, persistDB };
