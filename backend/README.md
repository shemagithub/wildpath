# WildPath Backend & Admin

API + control panel for bookings, enquiries, services, articles, site content, and field systems (Dawn Index, Habitat Pulse, Path Weaver flags).

Uses **MySQL** (`mysql2` pool). On boot the API creates the database/tables if needed and seeds catalog data.

## Quick start

1. Ensure MySQL is running locally (default: `127.0.0.1:3306`, user `root`, empty password).
2. Copy env and start:

```bash
cd backend
cp .env.example .env   # edit MYSQL_* if needed
npm run setup
npm run start
```

API: `http://127.0.0.1:8787/api/health`  
Admin: `http://127.0.0.1:8787/admin/` (after `npm run admin:build`)  
Admin (dev): `npm run admin:dev` → `http://127.0.0.1:5174/admin/`  
Default login: `admin` / `wildpath-admin`

## MySQL env

| Variable | Default |
|----------|---------|
| `MYSQL_HOST` | `127.0.0.1` |
| `MYSQL_PORT` | `3306` |
| `MYSQL_USER` | `root` |
| `MYSQL_PASSWORD` | _(empty)_ |
| `MYSQL_DATABASE` | `wildpath` |

## Scripts

- `npm run start` — API server
- `npm run dev` — API with reload
- `npm run admin:dev` — Admin Vite app
- `npm run admin:build` — Build admin into `admin/dist` (served at `/admin`)
