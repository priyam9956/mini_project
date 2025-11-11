# Carpool Nexus Backend

Express + TypeScript + Prisma (SQLite) backend for the carpool app.

## Setup

1. Copy env:

```bash
cp .env.example .env
```

2. Install deps:

```bash
npm install
```

3. Generate client and migrate:

```bash
npm run prisma:generate
npm run prisma:migrate
```

4. Run dev:

```bash
npm run dev
```

Server runs at `http://localhost:4000` by default.

## Endpoints

- Auth
  - POST /auth/register
  - POST /auth/login
  - POST /auth/logout
  - GET /auth/me
- Rides
  - GET /rides?origin=&destination=&date=
  - POST /rides (auth)
  - PATCH /rides/:id (auth)
  - DELETE /rides/:id (auth)
- Bookings
  - POST /bookings/:rideId/book (auth)
  - DELETE /bookings/:bookingId (auth)

Send credentials (cookies) from frontend requests.
