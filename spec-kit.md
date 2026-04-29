# SpecKit — Technical Specification
## Personal Income/Expense Tracking App

> **Version:** MVP  
> **Date:** 2025-04  
> **Stack:** Next.js 15 · TypeScript · SQLite · MCP (Filesystem)

---

## 1. Overview

**SpecKit** is a personal finance web app that allows users to record transactions (income/expense), classify them by category, view summarized reports by day/week/month, and export data as CSV.

### Main Goals
- Simple and runnable immediately with `npm run dev`
- No Docker or external database required
- Full-stack in a single Next.js repository
- Integrate MCP Filesystem Server so AI can read/write data files during development

---

## 2. Tech Stack

| Layer | Technology | Why this choice |
|---|---|---|
| Framework | Next.js 15 (App Router) | Full-stack, SSR + API routes |
| Language | TypeScript | Type safety |
| Database | SQLite (via `better-sqlite3`) | Zero-config, file-based |
| ORM | Drizzle ORM | Lightweight, type-safe |
| UI | Tailwind CSS + shadcn/ui | Fast, polished |
| Charts | Recharts | React-friendly, simple |
| MCP Server | `@modelcontextprotocol/server-filesystem` | Dev tooling |
| Validation | Zod | Schema validation |
| Testing | Vitest | Lightweight unit testing |

---

## 3. Project Structure

```
speckit/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # Dashboard (redirect)
│   ├── dashboard/
│   │   └── page.tsx                # Main page
│   ├── transactions/
│   │   ├── page.tsx                # Transaction list
│   │   └── new/page.tsx            # Create new transaction
│   ├── categories/
│   │   └── page.tsx                # Category management
│   └── api/
│       ├── transactions/
│       │   ├── route.ts            # GET list, POST create
│       │   └── [id]/route.ts       # GET, PUT, DELETE
│       ├── categories/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── reports/
│       │   └── route.ts            # Summary data for charts
│       └── export/
│           └── route.ts            # CSV export
├── components/
│   ├── dashboard/
│   │   ├── SummaryCards.tsx
│   │   ├── ExpenseChart.tsx
│   │   ├── CategoryPieChart.tsx
│   │   └── RecentTransactions.tsx
│   ├── transactions/
│   │   ├── TransactionForm.tsx
│   │   ├── TransactionList.tsx
│   │   └── TransactionFilters.tsx
│   └── ui/                         # shadcn/ui components
├── lib/
│   ├── db/
│   │   ├── index.ts                # DB connection
│   │   ├── schema.ts               # Drizzle schema
│   │   └── seed.ts                 # Seed data
│   ├── actions/                    # Server Actions
│   │   ├── transactions.ts
│   │   └── categories.ts
│   └── utils/
│       ├── format.ts               # Currency, date formatting
│       └── csv.ts                  # CSV export logic
├── mcp/
│   └── dev-server.ts               # MCP Filesystem Server (dev only)
├── data/
│   └── speckit.db                  # SQLite database file
├── .mcp.json                       # MCP server config
├── drizzle.config.ts
└── package.json
```

---

## 4. Database Schema

### 4.1 `categories` Table

```typescript
// lib/db/schema.ts
export const categories = sqliteTable('categories', {
  id:        integer('id').primaryKey({ autoIncrement: true }),
  name:      text('name').notNull().unique(),
  type:      text('type', { enum: ['income', 'expense', 'both'] }).notNull().default('both'),
  color:     text('color').notNull().default('#6366f1'),  // hex color
  icon:      text('icon').default('tag'),                 // lucide icon name
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});
```

**Default seed data:**

| name | type | color |
|---|---|---|
| Salary | income | #22c55e |
| Freelance | income | #10b981 |
| Food & Drinks | expense | #f97316 |
| Transportation | expense | #3b82f6 |
| Shopping | expense | #a855f7 |
| Entertainment | expense | #ec4899 |
| Healthcare | expense | #ef4444 |
| Other | both | #6b7280 |

### 4.2 `transactions` Table

```typescript
export const transactions = sqliteTable('transactions', {
  id:          integer('id').primaryKey({ autoIncrement: true }),
  type:        text('type', { enum: ['income', 'expense'] }).notNull(),
  amount:      real('amount').notNull(),                        // VND
  description: text('description').notNull(),
  categoryId:  integer('category_id').references(() => categories.id),
  date:        text('date').notNull(),                          // ISO 8601: YYYY-MM-DD
  note:        text('note'),
  createdAt:   integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt:   integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});
```

**Indexes:**
```sql
CREATE INDEX idx_transactions_date ON transactions(date);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_transactions_category ON transactions(category_id);
```

---

## 5. API Routes

### 5.1 Transactions

#### `GET /api/transactions`

**Query params (MVP — keep only what is needed):**

| Param | Type | Default | Description |
|---|---|---|---|
| `type` | `income\|expense` | - | Filter by type (UI toggle) |
| `limit` | number | 50 | Number of returned items |

**Response:**
```typescript
{
  data: Transaction[]
}
```

#### `POST /api/transactions`

**Body:**
```typescript
{
  type: 'income' | 'expense',
  amount: number,          // > 0
  description: string,     // min 1, max 200 chars
  categoryId: number,
  date: string,            // YYYY-MM-DD
  note?: string
}
```

#### `PUT /api/transactions/[id]`
Update a transaction. Body is similar to POST (all fields optional).

#### `DELETE /api/transactions/[id]`
Delete a transaction. Response: `{ success: true }`.

### 5.2 Categories

#### `GET /api/categories`
Return all categories. Optional query: `?type=income|expense|both`.

#### `POST /api/categories`
```typescript
{
  name: string,
  type: 'income' | 'expense' | 'both',
  color?: string,    // hex, default '#6366f1'
  icon?: string      // lucide icon name
}
```

#### `PUT /api/categories/[id]` / `DELETE /api/categories/[id]`
Standard CRUD. A category that has transactions cannot be deleted.

### 5.3 Reports

#### `GET /api/reports`

**Query params:**

| Param | Type | Description |
|---|---|---|
| `period` | `day\|week\|month\|year` | Granularity |
| `from` | string | Start date/time range |
| `to` | string | End date/time range |

**Response:**
```typescript
{
  summary: {
    totalIncome: number,
    totalExpense: number,
    balance: number
  },
  byPeriod: Array<{
    label: string,         // "2025-04-01", "W14", "2025-04"
    income: number,
    expense: number
  }>,
  byCategory: Array<{
    categoryId: number,
    categoryName: string,
    color: string,
    total: number,
    percentage: number
  }>
}
```

### 5.4 Export

#### `GET /api/export`

**MVP:** No query params needed — export all transactions for the **current month**.

Response: CSV file with headers:

```
ID,Type,Amount,Description,Category,Date,Note
```

---

## 6. UI

### 6.1 Dashboard (`/dashboard`)

**Layout:** Fixed left sidebar + right content area.

**Components:**

**SummaryCards** — 3 horizontal cards:
- Total Income (green)
- Total Expense (red)
- Balance (blue if positive, red if negative)

Each card shows: current month amount + % comparison against previous month.

**DateRangePicker** — Quick selections: Today / This Week / This Month / Last Month / Custom

**ExpenseChart** — Bar chart (Recharts):
- X-axis: day/week/month based on granularity
- Bars: Income (green) + Expense (red)

**CategoryPieChart** — Pie/Donut chart:
- Show top 6 expense categories
- Legend with name + % + amount

**RecentTransactions** — Table of 10 most recent transactions:
- Category icon avatar, name, date, amount (green/red)
- "View all" link

### 6.2 Transactions (`/transactions`)

**Action bar** — simplified:
- Toggle: All / Income / Expense (3 buttons, no dropdown needed)
- Button: **Export CSV** (current month)

**TransactionList** — Table, showing up to 50 most recent items, no pagination:

| Column | Content |
|---|---|
| Date | DD/MM/YYYY |
| Description | Transaction name |
| Category | Colored badge |
| Type | Income/Expense badge |
| Amount | Green/red, VND format |
| Actions | Edit · Delete |

Pagination: show 20 items/page.

### 6.3 Transaction Form (`/transactions/new` + edit modal)

**Fields:**
- Transaction type: Income / Expense toggle button (required)
- Amount: Number input, placeholder "0 ₫" (required, > 0)
- Description: Text input (required)
- Category: Select dropdown, filtered by selected type
- Date: Date picker, default today
- Note: Textarea (optional)

**Validation (Zod):**
```typescript
const transactionSchema = z.object({
  type: z.enum(['income', 'expense']),
  amount: z.number().positive('Amount must be greater than 0'),
  description: z.string().min(1).max(200),
  categoryId: z.number().int().positive(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  note: z.string().max(500).optional(),
});
```

### 6.4 Categories (`/categories`)

Simple CRUD table with:
- Color picker (12 preset colors)
- Icon picker (grid of 20 common lucide icons)
- Type toggle: Income / Expense / Both

---

## 7. MCP Integration

### 7.1 Purpose

Integrate **MCP Filesystem Server** so during development, the AI assistant (Claude) can:
- Read/inspect `data/speckit.db` (binary) through tools
- Read logs and config files in the project
- Write seed data or migration files

### 7.2 Installation

```bash
npm install -D @modelcontextprotocol/server-filesystem
```

### 7.3 `.mcp.json` Config File

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "@modelcontextprotocol/server-filesystem",
        "./data",
        "./logs"
      ]
    }
  }
}
```

Place `.mcp.json` at the project root. Claude Code and MCP clients will auto-detect it.

### 7.4 How to Use During Development

When Claude is asked about app data, it can:
```
Tool: read_file("data/speckit.db")         → Inspect raw DB
Tool: list_directory("data/")              → View files
Tool: write_file("data/seed-extra.sql")    → Write seed data
Tool: read_file("logs/app.log")            → Debug errors
```

### 7.5 Logging Setup

```typescript
// lib/logger.ts — write logs to file so MCP can read them
import fs from 'fs';
import path from 'path';

const LOG_FILE = path.join(process.cwd(), 'logs', 'app.log');

export function log(level: 'INFO' | 'ERROR' | 'WARN', msg: string, data?: unknown) {
  const entry = `[${new Date().toISOString()}] [${level}] ${msg} ${data ? JSON.stringify(data) : ''}\n`;
  fs.appendFileSync(LOG_FILE, entry);
}
```

---

## 8. Setup & Run Flow

### 8.1 Prerequisites

- Node.js >= 18
- npm >= 9

### 8.2 Setup

```bash
# 1. Clone and install
git clone <repo>
cd speckit
npm install

# 2. Setup database
npm run db:generate   # drizzle-kit generate
npm run db:migrate    # apply migrations
npm run db:seed       # seed categories + sample data

# 3. Run in development
npm run dev
```

App runs at: `http://localhost:3000`

### 8.3 Scripts in `package.json`

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "db:generate": "drizzle-kit generate",
    "db:migrate": "drizzle-kit migrate",
    "db:seed": "tsx lib/db/seed.ts",
    "db:studio": "drizzle-kit studio",
    "type-check": "tsc --noEmit",
    "lint": "eslint . --ext .ts,.tsx"
  }
}
```

### 8.4 Environment Variables

```bash
# .env.local (not required for SQLite, but used for configuration)
DATABASE_URL="./data/speckit.db"
NODE_ENV="development"
```

---

## 9. Main Processing Flows

### 9.1 Create Transaction

```
User submits form
  → Client validation (Zod, react-hook-form)
  → POST /api/transactions
  → Server validation (Zod)
  → Insert into SQLite
  → Revalidate cache (revalidatePath)
  → Redirect to /transactions
  → log(INFO, "transaction created", { id, type, amount })
```

### 9.2 Export CSV

```
User clicks "Export CSV"
  → GET /api/export?{filters}
  → Query SQLite with filters
  → Build CSV string (utf-8 with BOM for Excel)
  → Response with headers:
      Content-Type: text/csv; charset=utf-8
      Content-Disposition: attachment; filename="speckit-2025-04.csv"
  → Browser downloads automatically
```

### 9.3 Dashboard Load

```
Page load
  → Parallel fetch:
      GET /api/reports?period=day&from=...&to=...
      GET /api/transactions?limit=10
  → Render SummaryCards (server component)
  → Hydrate charts (client component)
  → DateRangePicker triggers re-fetch when range changes
```

---

## 10. Effort Estimate (MVP ~10h)

| Part | Effort | Notes |
|---|---|---|
| Project setup + DB schema + seed | 1.5h | Remove icon picker, fixed color presets |
| API routes (CRUD transactions + categories) | 2.5h | Keep core functionality |
| API routes (reports + CSV export) | 1.5h | Reports only need by-month |
| Dashboard UI + charts | 3h | 2 charts: bar + pie |
| Transaction list + form | 1.5h | **Remove filter/search** |
| MCP setup + logging | 0.5h | Quick config |
| **Total** | **~10h** | |

---

## 11. MVP Scope (Cut Down from v1.0)

### ✅ Keep
- Transaction CRUD (create, edit, delete)
- Dashboard: SummaryCards + BarChart (monthly) + PieChart (by category)
- Export CSV (all data or current month)
- Simple category management (CRUD, no icon picker)
- MCP Filesystem Server

### ❌ Exclude from MVP
- Transaction filter/search (→ v1.1)
- Pagination (show 50 items, no pagination)
- Previous-month % comparison in SummaryCards
- Free color picker → use 8 fixed preset colors
- Mobile responsive polish
- Detailed file logging

### 🔜 Reserve for v1.1
- Filter & search
- Pagination
- Custom date range picker
- Budget alerts

---

## 12. Currency Formatting

```typescript
// lib/utils/format.ts
export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}
// → "1.500.000 ₫"

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  }).format(new Date(date));
}
// → "29/04/2025"
```

---

*SpecKit Spec v1.0 — Ready to build.*
