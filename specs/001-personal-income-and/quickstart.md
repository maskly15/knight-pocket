## Quickstart: Personal Income and Expense Tracking MVP

## Prerequisites
- Docker Engine + Docker Compose plugin
- Git

## Run Locally (Primary Path)
1. From repository root, build and start:
   - `docker compose up --build`
2. Open:
   - `http://localhost:3000`

## Stop
- `docker compose down`

## Database Notes
- SQLite file path: `./data/speckit.db`
- Persist `data/` as a volume in `docker-compose.yml` to keep records between restarts.

## MVP Smoke Test
1. Create a category from Categories page.
2. Create an income transaction and an expense transaction.
3. Verify dashboard totals update.
4. Verify transaction listing pagination works with page size options `20`, `50`, and `100` (default `50`).
5. Export CSV and confirm headers:
   - `ID,Type,Amount,Description,Category,Date,Note`

## Troubleshooting
- If app fails to start, rebuild:
  - `docker compose down`
  - `docker compose up --build`
- If DB schema changed, run migration commands inside app container or startup script before serving traffic.

## Implementation Notes
- Core API routes, pages, and components for US1-US3 are scaffolded in `app/`, `components/`, and `lib/`.
- Contract and implementation are aligned for endpoints under `app/api/`.
- Full smoke execution is pending completion of dependency installation/runtime validation.
