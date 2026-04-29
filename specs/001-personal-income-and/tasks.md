# Tasks: Personal Income and Expense Tracking MVP

**Input**: Design documents from `/specs/001-personal-income-and/`  
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `contracts/openapi.yaml`, `quickstart.md`

**Tests**: Not explicitly requested in the feature spec, so this task list focuses on implementation tasks and smoke validation.

**Organization**: Tasks are grouped by user story so each story can be delivered and validated independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story label (`[US1]`, `[US2]`, `[US3]`) for story-specific phases only
- Every task includes an exact file path

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize runtime and project-level baseline for Docker-first local development.

- [X] T001 Create Docker runtime configuration in `Dockerfile`
- [X] T002 Create local orchestration setup in `docker-compose.yml`
- [X] T003 [P] Add container ignore rules in `.dockerignore`
- [X] T004 [P] Add environment example and defaults in `.env.example`
- [X] T005 [P] Add baseline scripts and dependencies in `package.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure required before implementing any user story.

**⚠️ CRITICAL**: Complete this phase before user story work.

- [X] T006 Define database schema for categories and transactions in `lib/db/schema.ts`
- [X] T007 [P] Configure database connection and migration wiring in `lib/db/index.ts`
- [X] T008 [P] Create seed data script for default categories and sample transactions in `lib/db/seed.ts`
- [X] T009 Create shared Zod validation schemas in `lib/validations/finance.ts`
- [X] T010 [P] Create shared API response helpers in `lib/utils/api-response.ts`
- [X] T011 [P] Create currency and date format utilities in `lib/utils/format.ts`
- [X] T012 Implement app shell and navigation layout in `app/layout.tsx`

**Checkpoint**: Foundation ready; all user stories can now be implemented.

---

## Phase 3: User Story 1 - Record Daily Transactions (Priority: P1) 🎯 MVP

**Goal**: Allow users to create, edit, list, and delete income/expense transactions with category linkage.

**Independent Test**: From UI, create/edit/delete transactions and verify `GET /api/transactions` shows expected data.

### Implementation for User Story 1

- [X] T013 [P] [US1] Implement categories list/create API in `app/api/categories/route.ts`
- [X] T014 [P] [US1] Implement category update/delete API with linked-transaction guard in `app/api/categories/[id]/route.ts`
- [X] T015 [P] [US1] Implement transaction list/create API in `app/api/transactions/route.ts`
- [X] T016 [US1] Implement transaction update/delete API in `app/api/transactions/[id]/route.ts`
- [X] T017 [P] [US1] Implement transaction form component in `components/transactions/TransactionForm.tsx`
- [X] T018 [P] [US1] Implement transaction list table component in `components/transactions/TransactionList.tsx`
- [X] T019 [US1] Build transactions page and wire list/actions in `app/transactions/page.tsx`
- [X] T020 [US1] Build create transaction page in `app/transactions/new/page.tsx`
- [X] T021 [US1] Build categories management page in `app/categories/page.tsx`

**Checkpoint**: User can fully manage transactions and categories from UI.

---

## Phase 4: User Story 2 - See Financial Summary on Dashboard (Priority: P2)

**Goal**: Show totals and chart summaries for financial insight.

**Independent Test**: With seeded transactions, dashboard totals and chart values match report API payload.

### Implementation for User Story 2

- [X] T022 [US2] Implement report aggregation endpoint in `app/api/reports/route.ts`
- [X] T023 [P] [US2] Implement summary cards component in `components/dashboard/SummaryCards.tsx`
- [X] T024 [P] [US2] Implement expense bar chart component in `components/dashboard/ExpenseChart.tsx`
- [X] T025 [P] [US2] Implement category pie chart component in `components/dashboard/CategoryPieChart.tsx`
- [X] T026 [US2] Build dashboard page data loading and composition in `app/dashboard/page.tsx`

**Checkpoint**: Dashboard renders consistent summary and category/period visuals.

---

## Phase 5: User Story 3 - Export Monthly Data to CSV (Priority: P3)

**Goal**: Export current-month transactions as a downloadable CSV file.

**Independent Test**: Click Export CSV from Transactions page and verify downloaded file headers and rows.

### Implementation for User Story 3

- [X] T027 [P] [US3] Implement CSV generation helper in `lib/utils/csv.ts`
- [X] T028 [US3] Implement export endpoint with current-month filter in `app/api/export/route.ts`
- [X] T029 [US3] Add Export CSV action to transactions UI in `app/transactions/page.tsx`

**Checkpoint**: CSV export works for both populated and empty current-month datasets.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Finish consistency, docs, and final validation across all stories.

- [X] T030 [P] Align API contract details with implementation in `specs/001-personal-income-and/contracts/openapi.yaml`
- [X] T031 [P] Update run and smoke-test instructions in `specs/001-personal-income-and/quickstart.md`
- [ ] T032 Run end-to-end MVP smoke validation and record notes in `specs/001-personal-income-and/quickstart.md`
- [X] T033 [P] Add project MCP config with least-privilege filesystem scope in `.mcp.json`
- [X] T034 Implement account-check API endpoint for MCP integration in `app/api/accounts/[id]/route.ts`
- [X] T035 Implement MCP account-checker server via app API in `mcp/account-checker.js`
- [X] T036 [P] Standardize MCP tool JSON output shape in `mcp/account-checker.js`
- [X] T037 [P] Enable MCP audit logging to `logs/mcp.log` in `mcp/account-checker.js`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: no dependencies.
- **Phase 2 (Foundational)**: depends on Phase 1 and blocks all stories.
- **Phases 3-5 (User Stories)**: start after Phase 2; implement in priority order for MVP.
- **Phase 6 (Polish)**: depends on selected story completion.

### User Story Dependencies

- **US1 (P1)**: depends only on foundational tasks.
- **US2 (P2)**: depends on foundational tasks and uses transaction/category data from US1.
- **US3 (P3)**: depends on foundational tasks and transaction data model from US1.

### Within Each User Story

- API routes before page wiring.
- Shared utility/component tasks marked `[P]` can run together.
- Page integration tasks run after related APIs/components are ready.

### Parallel Opportunities

- Setup: `T003`, `T004`, `T005` can run in parallel after `T001`/`T002` start.
- Foundational: `T007`, `T008`, `T010`, `T011` can run in parallel once `T006` starts.
- US1: `T013`, `T014`, `T015`, `T017`, `T018` can run in parallel.
- US2: `T023`, `T024`, `T025` can run in parallel.
- US3: `T027` can run in parallel with endpoint scaffolding work.

---

## Parallel Example: User Story 1

```bash
# Parallel API tasks
Task: "Implement categories list/create API in app/api/categories/route.ts"
Task: "Implement category update/delete API in app/api/categories/[id]/route.ts"
Task: "Implement transaction list/create API in app/api/transactions/route.ts"

# Parallel UI tasks
Task: "Implement transaction form component in components/transactions/TransactionForm.tsx"
Task: "Implement transaction list table component in components/transactions/TransactionList.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2.
2. Complete Phase 3 (US1).
3. Validate transaction/category CRUD end-to-end.
4. Demo or release MVP baseline.

### Incremental Delivery

1. Ship US1 for core data entry.
2. Add US2 for insights dashboard.
3. Add US3 for CSV portability.
4. Finish with Phase 6 polish and final smoke verification.

### Parallel Team Strategy

1. One developer handles infrastructure (Phases 1-2).
2. Then split stories:
   - Dev A: US1 APIs/pages
   - Dev B: US2 dashboard components
   - Dev C: US3 export flow
3. Reconcile in Phase 6.

---

## Notes

- `[P]` tasks should avoid same-file conflicts where possible.
- Keep story boundaries clear so each story remains independently testable.
- Prioritize small commits by logical task group.
