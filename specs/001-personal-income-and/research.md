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

### Decision 7: Transactions pagination behavior
- Decision: Implement pagination on transaction listing with default page size 50 and selectable page sizes 20/50/100.
- Rationale: Matches clarified product requirement while preserving simple list performance for MVP-sized data.
- Alternatives considered: Fixed non-paginated list limit 50 (insufficient flexibility), full infinite scroll (unnecessary complexity).

### Decision 8: Dashboard MVP scope boundary
- Decision: Keep dashboard limited to summary cards and charts in MVP; exclude date-range picker from current scope.
- Rationale: Keeps implementation focused on core value and avoids additional query-state complexity.
- Alternatives considered: Full date-range controls (deferred), multiple granular filters (out of scope).

### Decision 9: Design system policy
- Decision: Apply strict Martin design policy across UI (dark surfaces, grayscale + soul-purple accent only, no semantic red/green coding).
- Rationale: Aligns implementation with selected design direction and avoids conflicting visual semantics.
- Alternatives considered: Hybrid semantic color palette for income/expense (rejected to preserve design consistency).
