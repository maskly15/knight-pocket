export type CategoryType = "income" | "expense" | "both";
export type TransactionType = "income" | "expense";

export type Category = {
  id: number;
  name: string;
  type: CategoryType;
  color: string;
  icon: string;
  createdAt: number;
};

export type Transaction = {
  id: number;
  type: TransactionType;
  amount: number;
  description: string;
  categoryId: number;
  date: string;
  note: string | null;
  createdAt: number;
  updatedAt: number;
};

export type Account = {
  id: number;
  ownerName: string;
  email: string;
  status: "active" | "inactive" | "locked";
  balance: number;
  createdAt: number;
};

export const schemaSQL = `
CREATE TABLE IF NOT EXISTS accounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  owner_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'active',
  balance REAL NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL DEFAULT 'both',
  color TEXT NOT NULL DEFAULT '#6366f1',
  icon TEXT NOT NULL DEFAULT 'tag',
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT NOT NULL,
  amount REAL NOT NULL,
  description TEXT NOT NULL,
  category_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  note TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY(category_id) REFERENCES categories(id)
);
`;
