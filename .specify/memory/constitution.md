# SpecKit Constitution

## Core Principles

### I. Keep It Simple
Build the smallest solution that works for personal income/expense tracking. Avoid features not required by the current scope.

### II. Docker-First Local Run
The default way to run SpecKit is Docker. A new contributor must be able to start the app with one command:

`docker compose up --build`

If a non-Docker workflow is added, Docker must still stay the primary documented path.

### III. Single-App, Single-Database
SpecKit is one Next.js app with one SQLite database file. Do not split into microservices for MVP.

### IV. Predictable API + Validation
All API input must be validated with Zod. API routes must return consistent JSON shapes for success and errors.

### V. Safe, Maintainable Defaults
Use TypeScript strict mode, Drizzle for database access, and clear file structure. Prefer readability over clever abstractions.

## Technical Standards

- Required stack: Next.js 15 + TypeScript + SQLite + Drizzle + Zod.
- Database file location: `./data/speckit.db`.
- Do not hand-edit the SQLite file.
- Default local runtime is containerized.
- Environment values must be documented and have safe defaults.

## Developer Workflow

### Quick Start (Primary)
1. Ensure Docker and Docker Compose are installed.
2. Run: `docker compose up --build`
3. App is available at `http://localhost:3000`

### Database Workflow
When schema changes:
1. Update `lib/db/schema.ts`
2. Generate migration
3. Apply migration
4. Re-seed if needed

### Quality Gates
Before merge:
- App starts successfully in Docker.
- Core flows work: create transaction, list transactions, export CSV.
- Lint and type check pass.

## Governance

This constitution is the highest project rule set for engineering decisions. If any guide conflicts with this file, this constitution wins.

Amendments must:
1. Be small and explicit.
2. Include a reason.
3. Keep local Docker run simple.

**Version**: 1.0.0 | **Ratified**: 2026-04-29 | **Last Amended**: 2026-04-29
