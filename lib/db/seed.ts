import { db } from "./index";

const now = Math.floor(Date.now() / 1000);
const categories = [
  ["Salary", "income", "#22c55e"],
  ["Food", "expense", "#f97316"],
  ["Transport", "expense", "#3b82f6"],
  ["Other", "both", "#6b7280"]
];

for (const [name, type, color] of categories) {
  db.prepare(
    "INSERT OR IGNORE INTO categories(name, type, color, icon, created_at) VALUES (?, ?, ?, 'tag', ?)"
  ).run(name, type, color, now);
}

db.prepare(
  "INSERT OR IGNORE INTO accounts(id, owner_name, email, status, balance, created_at) VALUES (1, 'Demo User', 'demo@example.com', 'active', 1500000, ?)"
).run(now);

console.log("Seeded default categories.");
