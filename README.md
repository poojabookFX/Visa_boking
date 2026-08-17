# Trip2Explore

A visa booking website (frontend + backend) built in Next.js 14 — search
destinations, view visa requirements and pricing, submit an application
across a multi-step form, and track it by email. Styled around a
passport-stamp / boarding-pass visual identity.

## Stack

- **Framework:** Next.js 14 (App Router), TypeScript
- **Styling:** Tailwind CSS, self-hosted fonts (Fraunces, Plus Jakarta Sans, IBM Plex Mono via `@fontsource`)
- **Backend:** Next.js Route Handlers (`src/app/api/**`) — this *is* the backend, no separate server needed
- **Data storage:** a JSON file at `data/db.json` (auto-created), wrapped by `src/lib/db.ts`. Swap this for a real database later without touching the API route logic much.
- **Auth:** email + password, hashed with `bcryptjs`, session stored as an httpOnly JWT cookie (`src/lib/auth.ts`)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm run start
```

## What's included

**Pages**
- `/` — home page with hero, popular destinations, "how it works"
- `/destinations` — searchable, filterable visa listing (region + visa type)
- `/destinations/[slug]` — visa details, requirements, pricing breakdown
- `/apply/[slug]` — 3-step application form (trip details → travelers → review & submit)
- `/booking-confirmation/[id]` — confirmation with reference number
- `/my-bookings` — look up all applications by email, see status
- `/login`, `/signup` — account creation and login

**API routes**
- `GET /api/countries` — list/search/filter destinations (`?q=`, `?continent=`, `?visaType=`)
- `GET /api/countries/[slug]` — single destination
- `POST /api/bookings` — create an application
- `GET /api/bookings?email=` — list applications for an email
- `GET /api/bookings/[id]` — single application
- `POST /api/auth/signup`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`

## Data

- 12 sample destinations with realistic pricing (INR), visa types (e-Visa /
  Visa on Arrival / Sticker visa), processing times and document
  requirements live in `src/lib/countries.ts` — edit or extend this array to
  add more destinations.
- Bookings and users persist to `data/db.json`. Delete that file (or reset
  its contents to `{"users":[],"bookings":[]}`) to start fresh.

## Notes / what to add before going live

This is a functioning demo, not a production visa agency site. Before
using it for real bookings you'd want to add:

- A real database (Postgres/MySQL via Prisma, or a hosted document DB) instead of the JSON file — the JSON file won't scale past local/demo use and isn't safe for concurrent writes in production
- Real payment processing (Razorpay/Stripe) at the review step — right now "submit application" just records the booking, it doesn't charge anyone
- Document upload (passport scan, photo) — the form collects text fields only right now
- Email notifications (e.g. via Resend/SendGrid) when an application is submitted or its status changes
- An admin view to move applications through `pending_documents → in_review → approved/rejected`
- Rate limiting and stronger validation on the API routes
- Replace `JWT_SECRET` in `src/lib/auth.ts` with a real secret via environment variable in production

## Project structure

```
src/
  app/
    api/             → backend route handlers
    destinations/    → listing + detail pages
    apply/[slug]/    → application form page
    booking-confirmation/[id]/
    my-bookings/
    login/, signup/
    how-it-works/
    page.tsx         → home
    layout.tsx, globals.css
  components/        → Navbar, Footer, CountryCard, ApplyForm, SearchBar, FilterBar, PassportStamp
  lib/
    countries.ts     → destination dataset + search helpers
    db.ts            → JSON-file persistence for users/bookings
    auth.ts          → JWT session helpers
data/
  db.json            → runtime data (users, bookings)
```
