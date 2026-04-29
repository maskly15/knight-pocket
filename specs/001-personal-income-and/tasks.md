# Tasks: Personal Income and Expense Tracking MVP

**Input**: Design documents from `/specs/001-personal-income-and/`  
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `contracts/openapi.yaml`, `quickstart.md`

**Tests**: No explicit TDD requirement in spec, so this list prioritizes implementation and smoke validation tasks.

**Organization**: Tasks are grouped by user story to enable independent implementation and validation.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no direct dependency)
- **[Story]**: Story label for story-specific tasks (`[US1]`, `[US2]`, `[US3]`)
- Every task includes an exact file path

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Ensure Docker-first runtime and base project configuration are ready.

- [X] T001 Validate Docker-first runtime configuration in `Dockerfile`
- [X] T002 Validate local orchestration and persistent data mapping in `docker-compose.yml`
- [X] T003 [P] Verify container ignore rules in `.dockerignore`
- [X] T004 [P] Verify environment defaults in `.env.example`
- [X] T005 [P] Confirm core dependencies and scripts in `package.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core building blocks required before any user story implementation.

**⚠️ CRITICAL**: Complete this phase before starting user story tasks.

- [X] T006 Confirm SQLite schema alignment for categories/transactions in `lib/db/schema.ts`
- [X] T007 [P] Confirm DB connection and bootstrap in `lib/db/index.ts`
- [X] T008 [P] Confirm seed flow and baseline sample records in `lib/db/seed.ts`
- [X] T009 Implement/verify shared Zod validation schemas in `lib/validations/finance.ts`
- [X] T010 [P] Implement/verify consistent JSON response helpers in `lib/utils/api-response.ts`
- [X] T011 [P] Confirm currency/date format utilities in `lib/utils/format.ts`
- [X] T012 Apply and verify strict Martin global theme tokens in `app/globals.css`
- [X] T013 Implement/verify app shell navigation in `app/layout.tsx`

**Checkpoint**: Foundation complete, all user stories can proceed.

---

## Phase 3: User Story 1 - Record Daily Transactions (Priority: P1) 🎯 MVP

**Goal**: Users can create, edit, delete, filter, and paginate transactions with valid category linkage.

**Independent Test**: Create/edit/delete records from UI and verify `GET /api/transactions` with `type`, `page`, and `pageSize` returns expected rows/meta.

### Implementation for User Story 1

- [X] T014 [P] [US1] Implement categories list/create API in `app/api/categories/route.ts`
- [X] T015 [P] [US1] Implement category update/delete API with linked-transaction guard in `app/api/categories/[id]/route.ts`
- [X] T016 [US1] Implement transaction list/create API with pagination (`page`, `pageSize`) in `app/api/transactions/route.ts`
- [X] T017 [US1] Implement transaction update/delete API in `app/api/transactions/[id]/route.ts`
- [X] T018 [P] [US1] Implement transaction form interactions and validation messaging in `components/transactions/TransactionForm.tsx`
- [X] T019 [P] [US1] Implement transaction table rendering for paginated data in `components/transactions/TransactionList.tsx`
- [X] T020 [US1] Implement transactions page filter and page-size controls (20/50/100, default 50) in `app/transactions/page.tsx`
- [X] T021 [US1] Implement create transaction page wiring in `app/transactions/new/page.tsx`
- [X] T022 [US1] Implement categories management page table and actions in `app/categories/page.tsx`

**Checkpoint**: Transaction and category workflows are independently functional.

---

## Phase 4: User Story 2 - See Financial Summary on Dashboard (Priority: P2)

**Goal**: Users can view summary totals and chart data without advanced date-range controls.

**Independent Test**: With seeded data, dashboard totals and chart breakdown match `GET /api/reports` output.

### Implementation for User Story 2

- [X] T023 [US2] Implement report aggregation endpoint for summary/by-period/by-category in `app/api/reports/route.ts`
- [X] T024 [P] [US2] Implement summary cards with Martin card styling in `components/dashboard/SummaryCards.tsx`
- [X] T025 [P] [US2] Implement period chart component in `components/dashboard/ExpenseChart.tsx`
- [X] T026 [P] [US2] Implement category chart component in `components/dashboard/CategoryPieChart.tsx`
- [X] T027 [US2] Implement dashboard page composition without date-range picker in `app/dashboard/page.tsx`

**Checkpoint**: Dashboard story works independently with clarified MVP scope.

---

## Phase 5: User Story 3 - Export Monthly Data to CSV (Priority: P3)

**Goal**: Users can export current-month transactions to a valid CSV file.

**Independent Test**: Click Export CSV on transactions page and verify downloaded file headers and row correctness for both empty and non-empty months.

### Implementation for User Story 3

- [X] T028 [P] [US3] Implement/verify CSV builder helper with required headers in `lib/utils/csv.ts`
- [X] T029 [US3] Implement export endpoint with current-month filter and download headers in `app/api/export/route.ts`
- [X] T030 [US3] Integrate Export CSV action on transactions page in `app/transactions/page.tsx`

**Checkpoint**: CSV export flow works independently.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final consistency, docs alignment, and release-readiness checks.

- [X] T031 [P] Align API contract with pagination and response schema in `specs/001-personal-income-and/contracts/openapi.yaml`
- [X] T032 [P] Align data model with transaction pagination read model in `specs/001-personal-income-and/data-model.md`
- [X] T033 [P] Align planning decisions with clarify outputs in `specs/001-personal-income-and/plan.md`
- [X] T034 [P] Update Docker-first runbook and smoke test steps in `specs/001-personal-income-and/quickstart.md`
- [X] T035 [P] Ensure project MCP scope remains least-privilege in `.mcp.json`
- [X] T036 Implement/verify MCP account-check endpoint behavior in `app/api/accounts/[id]/route.ts`
- [X] T037 Implement/verify MCP account-check server output/logging in `mcp/account-checker.js`
- [ ] T038 Execute full MVP smoke flow and record results in `specs/001-personal-income-and/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: starts immediately.
- **Phase 2 (Foundational)**: depends on Phase 1 and blocks all stories.
- **Phase 3-5 (User Stories)**: start after Phase 2; recommended order P1 -> P2 -> P3.
- **Phase 6 (Polish)**: after selected story completion.

### User Story Dependencies

- **US1 (P1)**: depends only on Phase 2.
- **US2 (P2)**: depends on Phase 2 and transaction/category data availability.
- **US3 (P3)**: depends on Phase 2 and transaction data model from US1.

### Within Each User Story

- API and data processing tasks come before page-level composition.
- Tasks marked `[P]` can run concurrently when they touch different files.
- Complete page integration after endpoint/component readiness.

### Parallel Opportunities

- Setup: `T003`, `T004`, `T005` can run in parallel after `T001`/`T002`.
- Foundational: `T007`, `T008`, `T010`, `T011`, `T012` can run in parallel after `T006`.
- US1: `T014`, `T015`, `T018`, `T019` can run in parallel.
- US2: `T024`, `T025`, `T026` can run in parallel.
- US3: `T028` can run in parallel with endpoint scaffolding.

---

## Parallel Example: User Story 1

```bash
# Parallel API tasks
Task: "Implement categories list/create API in app/api/categories/route.ts"
Task: "Implement category update/delete API in app/api/categories/[id]/route.ts"

# Parallel UI tasks
Task: "Implement transaction form interactions in components/transactions/TransactionForm.tsx"
Task: "Implement transaction table rendering in components/transactions/TransactionList.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2.
2. Complete Phase 3 (US1).
3. Validate CRUD + filter + pagination behavior end-to-end.
4. Demo MVP baseline.

### Incremental Delivery

1. Deliver US1 for core financial record management.
2. Add US2 for dashboard insights.
3. Add US3 for data portability via CSV.
4. Finalize with Phase 6 polish and smoke validation.

### Parallel Team Strategy

1. One developer handles setup/foundation.
2. Then split:
   - Dev A: US1 APIs/pages
   - Dev B: US2 dashboard
   - Dev C: US3 export + docs alignment
3. Reconcile and verify in Phase 6.

---

## Notes

- Keep tasks independently executable and path-specific.
- Preserve strict Martin design constraints across UI tasks.
- Keep commits small and aligned to logical task groups.
