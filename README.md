# WIRPL - Task Recap & Reminder MVP

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL

## Quick Start (Docker)
1. Copy `.env.example` to `.env` if needed.
2. Run:
   ```bash
   docker compose up --build
   ```
3. Open web at `http://localhost:5173`.

## Quick Start (Local)
1. Ensure PostgreSQL is running and create DB `wirpl`.
2. Set env vars (see `.env.example`).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run API:
   ```bash
   npm run dev:api
   ```
5. Run Web:
   ```bash
   npm run dev:web
   ```

## API Summary
- `POST /api/pages`
- `GET /api/pages/:slug`
- `GET /api/pages/:slug/tasks?filter=all|upcoming|today_tomorrow|overdue|newest`
- `POST /api/pages/:slug/tasks`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Notes
- No auth in MVP.
- Anyone with link can add/edit/delete tasks.
- Reminder is visual only (no WA/email yet).
