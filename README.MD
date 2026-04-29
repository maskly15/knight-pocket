# Save Money - Deployment Guide

Simple deployment guide for the `save_money` app (Next.js + SQLite), with Docker as the primary path.

## 1) Prerequisites

- Docker Engine
- Docker Compose plugin

## 2) Environment Setup

Create your local env file from example:

```bash
cp .env.example .env
```

Default values:

- `DATABASE_URL=./data/speckit.db`
- `NODE_ENV=development`

## 3) Deploy with Docker (Recommended)

Build and start:

```bash
docker compose up --build -d
```

Check status:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs -f app
```

App URL:

- `http://localhost:3000`

Stop:

```bash
docker compose down
```

Stop and remove data volume mount files (optional cleanup):

```bash
rm -rf data/*
```

## 4) Non-Docker Run (Fallback)

```bash
npm install
npm run build
npm run start
```

## 5) Production Notes

- Ensure `data/` is persisted (current compose mounts `./data:/app/data`).
- Use reverse proxy (Nginx/Caddy) for TLS and domain routing.
- Restrict server/network access; this app has no authentication in current MVP.
- Keep backups of `data/speckit.db`.

## 6) Quick Smoke Check After Deploy

1. Open `http://localhost:3000/dashboard`
2. Create a category at `/categories`
3. Create a transaction at `/transactions/new`
4. Confirm list appears at `/transactions`
5. Click `Export CSV` and verify file download
