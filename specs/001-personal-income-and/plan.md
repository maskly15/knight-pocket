# Implementation Plan: Personal Income and Expense Tracking MVP

**Branch**: `001-personal-income-and` | **Date**: 2026-04-29 | **Spec**: `/specs/001-personal-income-and/spec.md`  
**Input**: Feature specification from `/specs/001-personal-income-and/spec.md`

## Summary

Build a Docker-first personal finance MVP in a single Next.js 15 + TypeScript codebase with SQLite storage. Deliver transaction/category CRUD, dashboard summaries, and monthly CSV export using Zod validation and Drizzle ORM.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 20 LTS  
**Primary Dependencies**: Next.js 15, Drizzle ORM, better-sqlite3, Zod, Tailwind CSS, shadcn/ui, Recharts  
**Storage**: SQLite file at `./data/speckit.db`  
**Testing**: Vitest for unit tests, route-level integration checks via API handlers  
**Target Platform**: Linux/macOS/Windows via Docker Desktop + Docker Compose  
**Project Type**: Full-stack web application (single repository)  
**Performance Goals**: Dashboard and transaction list responses under 300ms p95 for local MVP dataset (<50k rows)  
**Constraints**: Docker-first local run, no authentication in MVP, strict TypeScript, no direct SQL unless required  
**Scale/Scope**: Single-user local MVP, up to 50k transaction records

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Keep It Simple: PASS - focuses on essential CRUD, reporting, and export only.
- Docker-First Local Run: PASS - `docker compose up --build` is the primary workflow.
- Single-App, Single-Database: PASS - one Next.js app and one SQLite DB file.
- Predictable API + Validation: PASS - all input validated with Zod; consistent success/error response format.
- Safe Maintainable Defaults: PASS - strict TypeScript + Drizzle + clear feature-oriented file layout.

Post-Design Re-check: PASS (no constitutional violations introduced by Phase 1 artifacts).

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

tests/
├── unit/
└── integration/
```

**Structure Decision**: Use a single Next.js app structure with App Router and colocated API routes. This directly matches constitution constraints and keeps operational complexity low for MVP.

## Phase 0 Research Decisions

Research outcomes are captured in `/specs/001-personal-income-and/research.md` and resolve all clarification points for runtime, validation strategy, API contract style, and Docker workflow.

## Phase 1 Design Outputs

- Data model defined in `/specs/001-personal-income-and/data-model.md`
- API contract defined in `/specs/001-personal-income-and/contracts/openapi.yaml`
- Developer runbook defined in `/specs/001-personal-income-and/quickstart.md`
- Agent context updated in `.cursor/rules/specify-rules.mdc`

## Complexity Tracking

No constitution violations requiring justification.
