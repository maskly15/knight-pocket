# agent.md — SpecKit

Guidelines for AI coding agents (Claude Code or equivalent) when working on the **SpecKit** project.

---

## What This Project Is

SpecKit is a personal income/expense tracking app. It is a full-stack app using Next.js 15, TypeScript, and SQLite. The goal is simplicity: run immediately with `npm run dev`, without Docker or an external database.

Read `speckit-spec.md` for full requirements. That file is the single source of truth.

---

## Stack & Tools

```
Next.js 15 (App Router)  — framework
TypeScript               — language
SQLite + better-sqlite3  — database (file: ./data/speckit.db)
Drizzle ORM              — schema + queries
Tailwind CSS + shadcn/ui — UI
Recharts                 — charts
Zod                      — validation
MCP Filesystem Server    — dev tooling (./data, ./logs)
```

---

## Mandatory Rules

### Code
- **Always use strict TypeScript.** Do not use `any`. If type escape is needed, use `unknown` and narrow it.
- **Use Zod for all client input** — in both API routes and Server Actions.
- **Use Drizzle for all queries** — do not write raw SQL unless Drizzle cannot support it.
- **Server Components are the default.** Add `"use client"` only when truly needed (state, event handlers, browser APIs).
- **Do not use `useEffect` for data fetching** — use Server Components or React Query when client fetch is required.

### Files & Directories
- API routes: `app/api/<resource>/route.ts` and `app/api/<resource>/[id]/route.ts`
- Server Actions: `lib/actions/<resource>.ts`
- DB schema: edit only in `lib/db/schema.ts`, then run `npm run db:generate`
- Utility functions: `lib/utils/` — pure TypeScript, no Next.js imports

### Commit
- Each commit should do exactly one thing
- Format: `type(scope): message` — example: `feat(transactions): add create API route`
- Types: `feat` | `fix` | `refactor` | `chore` | `docs`

---

## Build Order (MVP)

Follow this order. Do not skip ahead:

```
1. [ ] Project scaffold + install packages
2. [ ] DB schema (categories + transactions) + migration + seed
3. [ ] API: GET/POST /api/transactions
4. [ ] API: PUT/DELETE /api/transactions/[id]
5. [ ] API: GET/POST/PUT/DELETE /api/categories
6. [ ] API: GET /api/reports
7. [ ] API: GET /api/export (CSV)
8. [ ] Layout + Sidebar
9. [ ] Dashboard: SummaryCards
10. [ ] Dashboard: ExpenseChart (bar)
11. [ ] Dashboard: CategoryPieChart (donut)
12. [ ] Transactions page: list
13. [ ] Transactions page: form (create + edit)
14. [ ] Categories page
15. [ ] MCP config (.mcp.json)
16. [ ] Full smoke test
```

Mark `[x]` when done. Do not mark complete before manual testing.

---

## MCP — How To Use

MCP Filesystem Server exposes 2 folders: `./data` and `./logs`.

**Use it when:**
- You need to inspect the DB file → `read_file("data/speckit.db")`
- You need to list files → `list_directory("data/")`
- You need to write temporary seed SQL → `write_file("data/seed-extra.sql", ...)`
- You need to read error logs → `read_file("logs/app.log")`

**Do not use MCP for:**
- Editing source code (use editor tools)
- Reading files outside `./data` and `./logs`

---

## API — Contract Summary

| Method | Path | Description |
|---|---|---|
| GET | `/api/transactions` | List, params: `type`, `limit=50` |
| POST | `/api/transactions` | Create |
| PUT | `/api/transactions/[id]` | Update |
| DELETE | `/api/transactions/[id]` | Delete |
| GET | `/api/categories` | List, param: `type` |
| POST | `/api/categories` | Create |
| PUT | `/api/categories/[id]` | Update |
| DELETE | `/api/categories/[id]` | Delete (error if linked transactions exist) |
| GET | `/api/reports` | Summary + byPeriod + byCategory |
| GET | `/api/export` | Current month CSV |

**Standard response format:**
```typescript
// Success
{ data: T }
{ data: T, meta: { total: number } }

// Error
{ error: string, code?: string }
```

**HTTP status:**
- `200` OK, `201` Created, `204` No Content (delete)
- `400` Validation error, `404` Not found, `500` Server error

---

## Database

**Never** edit `speckit.db` directly by hand. Always use:
```bash
npm run db:migrate   # apply migrations
npm run db:seed      # reset + reseed
npm run db:studio    # GUI inspect (Drizzle Studio)
```

When schema changes:
1. Edit `lib/db/schema.ts`
2. `npm run db:generate` → create migration file
3. `npm run db:migrate` → apply migration
4. If there is a breaking change → update seed data

---

## Error Handling

```typescript
// Standard API route pattern
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = transactionSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const result = await createTransaction(parsed.data);
    return Response.json({ data: result }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/transactions]', err);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
```

---

## Display Formatting

```typescript
// VND currency — use this function, no inline formatting
formatVND(1500000)  // → "1.500.000 ₫"

// Date — use this function
formatDate("2025-04-29")  // → "29/04/2025"
```

Both functions are in `lib/utils/format.ts`.

---

## Do Not Build In MVP

If you are tempted to build any of the following — **stop**:

- ❌ Filter / search transactions
- ❌ Pagination
- ❌ Authentication
- ❌ Mobile responsive polish
- ❌ Previous-month % comparison
- ❌ Budget alerts
- ❌ CSV import

Write it in `TODO.md` if you want to remember it, but do not implement it.

---

## When You Are Stuck

1. Re-read the spec: `speckit-spec.md` — related section
2. Check Drizzle docs for complex queries
3. Check Next.js 15 docs for unusual App Router behavior
4. Inspect DB via MCP: `read_file("data/speckit.db")` or `npm run db:studio`
5. Check logs: `read_file("logs/app.log")`

---

*agent.md — update this file when there are new architecture decisions.*