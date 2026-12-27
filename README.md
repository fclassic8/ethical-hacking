# HACKER C

HACKER C is a cybersecurity learning platform rebuild. This repository preserves the existing dark, mobile-friendly course experience and the **I Know the OS** lesson outline while the backend and account model are improved in phases.

## Current foundation

- Node.js 22+ and Express server.
- SQLite persistence for accounts, sessions, course content and per-account lesson progress.
- Learner registration, login and logout with hashed passwords and session cookies.
- Admin course editing with server-side authorization.
- Admin access requires the configured `ADMIN_EMAIL` account and a separate `ADMIN_UNLOCK_PASSWORD`.
- The first course is seeded as **I Know the OS** with its seven lesson titles, test section and certificate section.
- Static website files are served from `public/`; server files and the database are kept outside the public directory.

The lesson bodies and quiz questions are still placeholders for the course owner to write. Course editing, student enrollment, durable quiz results, certificates, password recovery, email verification and analytics are not all implemented yet. Do not treat this rebuild as production-ready until those phases and deployment checks are complete.

## Run locally

Install Node.js 22 or later, copy `.env.example` to `.env`, set `ADMIN_EMAIL` and `ADMIN_UNLOCK_PASSWORD`, then run:

```sh
npm install
npm start
```

Open `http://localhost:3000`. By default, SQLite is stored at `data/hacker-c.sqlite`. Set `DATABASE_PATH` to choose another location.

The configured administrator signs in with their normal account, then unlocks the course manager with the separate admin password. Other accounts remain learners. Admin access expires after eight hours.

## Environment variables

- `PORT` — HTTP port; Render supplies this automatically.
- `DATABASE_PATH` — SQLite database path.
- `ADMIN_EMAIL` — email of the administrator account.
- `ADMIN_UNLOCK_PASSWORD` — separate secret required to unlock admin tools.
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_MONTHLY_PRICE_ID`, `APP_URL` — optional Stripe settings.

Never commit `.env` or real credentials.

## Project layout

- `server.js` — HTTP API, auth, course/progress routes and static hosting.
- `public/` — dashboard, course reader, course manager, and their browser scripts/styles.
- `default-course.json` — first-run starter course; existing database course data is not overwritten.
- `data/` — local SQLite database (ignored by Git).

## Rebuild roadmap

1. Secure deployment and add versioned database migrations and tests.
2. Add verified account setup, password reset, and durable session management.
3. Normalize courses, modules, lessons, enrollments, quizzes, attempts, results and certificates.
4. Build separate admin and student dashboards backed by real database data.
5. Add safe media storage, announcements, analytics, and production deployment checks.

When migrating from the older browser-only project, export each course as JSON and keep a copy of the browser's progress data before importing it. Do not delete the old project or its data until the imported content has been verified.

All hands-on security material should use legal, controlled labs and systems with explicit permission. HACKER C is an independent learning project; assets should be original or properly licensed.
