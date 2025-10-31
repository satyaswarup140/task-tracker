// src/db/database.js
const Database = require("better-sqlite3");

let db;

function initDB() {
  db = new Database("tasks.db", { verbose: console.log });

  db.prepare(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT DEFAULT 'pending'
    )
  `).run();

  console.log("✅ SQLite database initialized successfully");
}

function getDB() {
  return db;
}

module.exports = { initDB, getDB };
