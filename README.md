# wildpath

WildPath Eco-Ventures — East Africa eco-tourism site for birding, conservation, hiking, motorbiking, water adventures, and bookable services.

## Stack

- **Frontend:** React + TypeScript (Vite), GSAP, Lenis
- **Backend:** Express + MySQL (`backend/`)
- **Admin:** Control panel at `/admin` (bookings, enquiries, CMS, field systems)

## Frontend

```bash
npm install
npm run dev
```

## Backend + admin

```bash
cd backend
cp .env.example .env   # set MYSQL_* as needed
npm run setup
npm run start          # API http://127.0.0.1:8787
npm run admin:build    # optional: serve admin from API
```

Default admin login: `admin` / `wildpath-admin`

## Deploy

- **GitHub:** https://github.com/shemagithub/wildpath
- **Live site (Vercel):** https://wildpath-rust.vercel.app
- Frontend SPA is deployed from this repo; set `VITE_API_URL` in Vercel if you host the MySQL API elsewhere for bookings/contact
