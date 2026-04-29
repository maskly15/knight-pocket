# Implementation Plan: Personal Income and Expense Tracking MVP

**Branch**: `001-personal-income-and` | **Date**: 2026-04-29 | **Spec**: `/specs/001-personal-income-and/spec.md`  
**Input**: Feature specification from `/specs/001-personal-income-and/spec.md`

## Summary

Deliver a Docker-first personal finance MVP in a single Next.js 15 + TypeScript application with SQLite persistence, covering transaction/category CRUD, dashboard summaries/charts, and CSV export. Implementation follows strict Martin design language and clarified pagination behavior (default 50, options 20/50/100).

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 20 LTS  
**Primary Dependencies**: Next.js 15, Drizzle ORM, better-sqlite3, Zod, Recharts  
**Storage**: SQLite file at `./data/speckit.db`  
**Testing**: TypeScript checks + route/integration validation for core APIs  
**Target Platform**: Linux/macOS/Windows local via Docker Desktop + Docker Compose  
**Project Type**: Full-stack web application (single repository)  
**Performance Goals**: Local dashboard and transaction APIs under 300ms p95 for MVP dataset  
**Constraints**: Docker-first run, strict TypeScript, Zod validation for all inputs, consistent API response shape  
**Scale/Scope**: Single-user local MVP, up to 50k transaction records, transaction page size options 20/50/100

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Keep It Simple: PASS - scope limited to essential CRUD/reporting/export + requested pagination.
- Docker-First Local Run: PASS - `docker compose up --build` remains primary workflow.
- Single-App, Single-Database: PASS - one Next.js app and one SQLite file.
- Predictable API + Validation: PASS - Zod and consistent API response format required for all routes.
- Safe Maintainable Defaults: PASS - strict TypeScript, Drizzle access pattern, feature-oriented structure.

Post-Design Re-check: PASS (no constitutional violations introduced).

## Project Structure

### Documentation (this feature)

```text
specs/001-personal-income-and/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── openapi.yaml
└── tasks.md
```

### Source Code (repository root)

```text
app/
├── dashboard/page.tsx
├── transactions/page.tsx
├── transactions/new/page.tsx
├── categories/page.tsx
└── api/
    ├── transactions/route.ts
    ├── transactions/[id]/route.ts
    ├── categories/route.ts
    ├── categories/[id]/route.ts
    ├── reports/route.ts
    └── export/route.ts

components/
├── dashboard/
├── transactions/
└── ui/

lib/
├── db/
│   ├── index.ts
│   ├── schema.ts
│   └── seed.ts
├── actions/
└── utils/

data/
└── speckit.db
```

**Structure Decision**: Single Next.js App Router codebase with co-located API routes and shared domain utilities to keep MVP delivery simple, testable, and aligned with constitution constraints.

## Complexity Tracking

No constitution violations requiring justification.
