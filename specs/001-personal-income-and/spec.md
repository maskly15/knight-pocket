# Feature Specification: Personal Income and Expense Tracking MVP

**Feature Branch**: `001-personal-income-and`  
**Created**: 2026-04-29  
**Status**: Draft  
**Input**: User description: "Personal income and expense tracking app with dashboard and CSV export"

## Clarifications

### Session 2026-04-29

- Q: How should MCP be configured for stable per-session usage? → A: Add a project-level `.mcp.json` with filesystem MCP enabled.
- Q: What MCP access scope should be granted by default? → A: Apply least-privilege scope, limited to `./data` and `./logs`.
- Q: How should account-check logic be implemented in MCP? → A: Implement account-check MCP tools via app APIs (`/api/...`) instead of direct DB access.
- Q: What output format should MCP business tools return? → A: Standardize tool output as JSON: `status`, `code`, `message`, `data`.
- Q: What observability requirement should MCP tools include? → A: Enable MCP audit logging to `logs/mcp.log` with tool name, summarized input/output, and execution time.

### Session 2026-04-29 (Clarify Round 2)

- Q: Which document is the source of truth when conflicts happen? → A: Prioritize `specs/001-personal-income-and/spec.md`.
- Q: What is the primary local runtime mode? → A: Docker-first with `docker compose up --build`.
- Q: Should transactions list use pagination in MVP? → A: Yes, support pagination with default page size 50 and selectable sizes 20/50/100.
- Q: Should dashboard include advanced date-range picker in MVP? → A: No, keep summary cards and charts only.
- Q: Should design allow semantic colors for income/expense? → A: No, apply strict Martin design policy (grayscale + soul-purple family only).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Record Daily Transactions (Priority: P1)

As a user, I can create, edit, and delete income/expense transactions so I always have accurate financial records.

**Why this priority**: This is the core value of the app. Without transaction CRUD, no other feature is useful.

**Independent Test**: Can be fully tested by creating, editing, and deleting transactions from the UI and verifying data changes in list and API responses.

**Acceptance Scenarios**:

1. **Given** I am on the transaction form, **When** I submit valid income data, **Then** a new transaction is stored and visible in the transaction list.
2. **Given** an existing transaction, **When** I edit amount and category, **Then** the list reflects updated values.
3. **Given** an existing transaction, **When** I delete it, **Then** it no longer appears in the list.

---

### User Story 2 - See Financial Summary on Dashboard (Priority: P2)

As a user, I can view total income, total expense, and balance with charts so I understand spending trends quickly.

**Why this priority**: Summary visibility turns raw transaction data into actionable insight.

**Independent Test**: Can be tested by seeding known data and verifying totals and chart segments match expected values.

**Acceptance Scenarios**:

1. **Given** transactions exist in the selected period, **When** I open dashboard, **Then** summary cards show total income, total expense, and balance.
2. **Given** expenses span multiple categories, **When** dashboard renders category chart, **Then** category totals and percentages are correct.

---

### User Story 3 - Export Monthly Data to CSV (Priority: P3)

As a user, I can export current-month transactions as CSV so I can share or analyze data outside the app.

**Why this priority**: Export supports practical reporting needs and user data portability.

**Independent Test**: Can be tested by clicking export and validating downloaded CSV headers and row data against known transactions.

**Acceptance Scenarios**:

1. **Given** current-month transactions exist, **When** I click Export CSV, **Then** browser downloads a CSV file with required headers and rows.
2. **Given** no current-month transactions, **When** I export CSV, **Then** a valid CSV file is still returned with headers.

---

### Edge Cases

- User submits amount `<= 0` or missing required fields.
- User selects a category that does not match transaction type.
- User tries to delete a category linked to transactions.
- Very large amount values still render correctly in VND format.
- Export behavior when there are no rows in selected month.
- MCP account-check tool must return structured error JSON when target API is unavailable.
- MCP tool execution must avoid leaking sensitive account fields in logs; only summarized payloads are logged.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to create, edit, and delete transactions with fields: type, amount, description, category, date, and optional note.
- **FR-002**: System MUST validate all transaction and category payloads using Zod before database write.
- **FR-003**: System MUST provide transaction listing with optional type filter (`income` or `expense`) and pagination support with default page size 50.
- **FR-004**: System MUST provide category CRUD and reject deleting categories that have linked transactions.
- **FR-005**: System MUST provide report API returning summary totals and grouped data for charts.
- **FR-006**: System MUST provide CSV export endpoint for current-month transactions with headers `ID,Type,Amount,Description,Category,Date,Note`.
- **FR-007**: System MUST run locally with Docker using `docker compose up --build`.
- **FR-008**: System MUST persist data in SQLite file `./data/speckit.db`.
- **FR-009**: System MUST return consistent JSON response shape for API success and error cases.
- **FR-010**: System MUST include `.mcp.json` at project root to configure MCP servers for repeatable per-session usage.
- **FR-011**: System MUST restrict filesystem MCP scope to `./data` and `./logs` only.
- **FR-012**: System MUST implement account-check MCP behavior through app API endpoints rather than direct database reads.
- **FR-013**: MCP account-related tools MUST return standardized JSON with fields: `status`, `code`, `message`, `data`.
- **FR-014**: System MUST write MCP audit logs to `logs/mcp.log`, including tool name, summarized input/output, and execution duration.
- **FR-015**: System MUST provide transaction page-size options of 20, 50, and 100 items per page.

### Key Entities *(include if feature involves data)*

- **Category**: Defines classification for transactions; includes `id`, `name`, `type`, `color`, `icon`, timestamps.
- **Transaction**: Financial record; includes `id`, `type`, `amount`, `description`, `categoryId`, `date`, `note`, timestamps.
- **ReportSummary**: Computed values including `totalIncome`, `totalExpense`, and `balance` for a period.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: New contributor can start app locally with `docker compose up --build` in under 10 minutes.
- **SC-002**: 100% of create/edit transaction requests with valid input return success; invalid payloads return validation errors.
- **SC-003**: Dashboard totals for a seeded dataset match expected values exactly.
- **SC-004**: CSV export completes successfully and file opens in spreadsheet tools with valid headers.
- **SC-005**: MCP filesystem access is limited to `data/` and `logs/`, with no access outside configured roots.
- **SC-006**: MCP account-check tools consistently return standardized JSON for both success and failure responses.

## Assumptions

- Single-user local use is the primary MVP target; authentication is out of scope.
- SQLite is sufficient for MVP data volume.
- Mobile UX polish is out of scope for initial release.
- Default export period is current month only.
