## Research: Personal Income and Expense Tracking MVP

### Decision 1: Docker runtime baseline
- Decision: Use `node:20-alpine` as runtime/build image baseline and Docker Compose for local startup.
- Rationale: Stable LTS runtime, small image footprint, and broad compatibility with Next.js tooling.
- Alternatives considered: `node:18-alpine` (older baseline), non-containerized local Node (violates Docker-first principle).

### Decision 2: API validation strategy
- Decision: Validate all request payloads and key query parameters with Zod schemas in API routes and shared domain modules.
- Rationale: Keeps contract checks explicit, type-safe, and aligned between runtime and TypeScript types.
- Alternatives considered: Manual validation (error-prone), framework-only validation (less reusable across routes/actions).

### Decision 3: Database access approach
- Decision: Use Drizzle ORM over SQLite (`better-sqlite3`) for all CRUD/reporting queries.
- Rationale: Type-safe schema-first workflow with migrations and predictable query behavior for MVP complexity.
- Alternatives considered: Raw SQL everywhere (more brittle), Prisma (heavier setup for this scope).

### Decision 4: Contract format for endpoints
- Decision: Define REST endpoint contracts in a lightweight OpenAPI file under `contracts/openapi.yaml`.
- Rationale: Enables clear endpoint definitions for implementation and test writing without overengineering.
- Alternatives considered: Markdown-only endpoint docs (less machine-readable), full codegen pipeline (too heavy for MVP).

### Decision 5: Reporting and export boundaries
- Decision: Keep reports to summary/by-period/by-category and CSV export to current month by default.
- Rationale: Matches MVP goals while limiting complexity in query filtering and UI behavior.
- Alternatives considered: Arbitrary date-range export and advanced analytics (deferred to later versions).

### Decision 6: Testing focus for MVP
- Decision: Prioritize unit tests for formatters/validators and integration tests for API route behavior.
- Rationale: Provides high confidence on data integrity and user-critical flows with low maintenance overhead.
- Alternatives considered: Full end-to-end suite from day one (higher cost and slower iteration).
