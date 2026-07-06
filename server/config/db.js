const Database = require("better-sqlite3");
const bcrypt = require("bcryptjs");

const db = new Database("billflow.db");

// Create users table
db.exec(`CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE,
  password TEXT,
  role TEXT
)`);

// Seed default accounts
const seed = [
  ["admin@billflow.com",   "admin123",   "admin"],
  ["finance@billflow.com", "finance123", "finance"],
  ["manager@billflow.com", "manager123", "manager"],
  ["user@billflow.com",    "user123",    "user"],
];

seed.forEach(([email, pw, role]) => {
  const exists = db.prepare("SELECT 1 FROM users WHERE email=?").get(email);
  if (!exists) {
    db.prepare("INSERT INTO users(email,password,role) VALUES(?,?,?)")
      .run(email, bcrypt.hashSync(pw, 8), role);
  }
});

module.exports = db;

