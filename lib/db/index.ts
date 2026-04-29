import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { schemaSQL } from "./schema";

const dbPath = process.env.DATABASE_URL ?? "./data/speckit.db";
const absolute = path.resolve(process.cwd(), dbPath);
fs.mkdirSync(path.dirname(absolute), { recursive: true });

export const db = new Database(absolute);
db.pragma("journal_mode = WAL");
db.exec(schemaSQL);

const accountColumns = db.prepare("PRAGMA table_info(accounts)").all() as Array<{ name: string }>;
if (!accountColumns.some((col) => col.name === "balance")) {
  db.exec("ALTER TABLE accounts ADD COLUMN balance REAL NOT NULL DEFAULT 0");
}

db.prepare(
  "INSERT OR IGNORE INTO accounts(id, owner_name, email, status, balance, created_at) VALUES (1, 'Demo User', 'demo@example.com', 'active', 1500000, ?)"
).run(Math.floor(Date.now() / 1000));
db.prepare("UPDATE accounts SET balance = 1500000 WHERE id = 1 AND balance = 0").run();
