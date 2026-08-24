# Dental Clinic Website — Dr. Abhiney Puri

A production-grade dental clinic website and web application: a public marketing
site with online appointment booking, and a private admin dashboard for managing
appointments, services, gallery photos, and clinic information.

> **No information has been invented.** Every clinic fact not explicitly supplied
> (address, phone, email, hours, services, biography, reviews) is stored as a
> clearly marked placeholder until the clinic provides the real value. See
> [What Still Needs Real Clinic Information](#what-still-needs-real-clinic-information)
> below.

## 1. Project Structure

```
src/
  app/
    (site)/            Public website (home, about, services, gallery, contact, appointment)
    admin/              Admin dashboard (login + protected /admin/(dashboard) routes)
    api/                REST API route handlers (thin controllers)
  components/
    ui/                 Design-system primitives (Button, Container, ImagePlaceholder, ...)
    layout/              Site header/footer
    sections/            Homepage/page sections (Hero, About, Services, Contact, ...)
    forms/               Client-side forms (appointment booking)
    gallery/             Gallery grid + lightbox
    admin/               Admin dashboard UI (appointments/services/gallery/settings managers)
  lib/
    repositories/        Data-access layer (Prisma queries only)
    services/             Business logic + validation + audit logging
    validations/          Zod schemas
    auth.ts               NextAuth (Auth.js v5) configuration
    db.ts                  Prisma client singleton
    rate-limit.ts           In-memory rate limiter for public endpoints
    logger.ts                Structured JSON logger
    audit.ts                  Audit log writer
  proxy.ts                Route protection for /admin/* (Next.js 16 "proxy", formerly middleware)
prisma/
  schema.prisma          Database schema
  seed.ts                 Seeds one admin user + clinic setting placeholders (no fake content)
```

Architecture follows: **Routes (API handlers) → Services (business logic +
validation + audit logging) → Repositories (Prisma queries) → Database**, with
Zod validation at every write boundary.

## 2. Technologies Used

- **Framework:** Next.js 16 (App Router, TypeScript, Turbopack)
- **Styling:** Tailwind CSS v4
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Validation:** Zod
- **Auth:** NextAuth.js (Auth.js v5), credentials + bcrypt password hashing, JWT sessions
- **Icons:** lucide-react

## 3. Database Schema

Defined in `prisma/schema.prisma`:

| Model | Purpose |
|---|---|
| `User` | Admin/staff accounts (email, hashed password, role) |
| `Appointment` | Patient booking requests (status: PENDING/CONFIRMED/COMPLETED/CANCELLED) |
| `Service` | Dental services shown on the public site (draft/published) |
| `ServiceImage` | Images belonging to a service (1-to-many) |
| `GalleryImage` | Clinic gallery photos, categorized, draft/published |
| `ClinicSetting` | Key/value store for editable clinic info (name, phone, hours, bio, ...) |
| `AuditLog` | Records every admin mutation (who, what, when) |

Each model has an indexed primary key, appropriate foreign keys/indexes
(`status`, `slug`, `key`, etc.), and `createdAt`/`updatedAt` timestamps. Bulk
clinic-setting updates run inside a `$transaction`.

## 4. API Endpoints

All routes are under `/api`. Admin-only routes require an authenticated session
(enforced server-side in every handler, not just at the UI layer).

| Method | Path | Access | Purpose |
|---|---|---|---|
| POST | `/api/appointments` | Public (rate-limited) | Book an appointment |
| GET | `/api/appointments` | Admin | List/filter/search appointments |
| GET | `/api/appointments/:id` | Admin | Get one appointment |
| PATCH | `/api/appointments/:id` | Admin | Update status / admin notes |
| PATCH | `/api/appointments/:id/reschedule` | Admin | Change date/time |
| GET | `/api/services` | Public | List published services (`?all=true` + admin session → all) |
| POST | `/api/services` | Admin | Create a service |
| GET/PATCH/DELETE | `/api/services/:id` | Admin | Read/update/delete a service |
| POST | `/api/services/:id/images` | Admin | Add a service image |
| DELETE | `/api/services/:id/images/:imageId` | Admin | Remove a service image |
| GET | `/api/gallery` | Public | List published gallery photos (`?category=`, or `?all=true` + admin) |
| POST | `/api/gallery` | Admin | Add a gallery photo |
| PATCH/DELETE | `/api/gallery/:id` | Admin | Update/delete a gallery photo |
| GET | `/api/clinic-settings` | Public | Read all clinic settings |
| PATCH | `/api/clinic-settings` | Admin | Bulk update clinic settings |
| * | `/api/auth/*` | — | NextAuth sign-in/sign-out/session |

Every write endpoint validates input with Zod, returns `422` with field errors on
invalid input, and writes an audit log entry. The public appointment-booking
endpoint is rate-limited (5 requests / 15 minutes / IP).

## 5. Admin Credentials (Development Only)

Seeded from `.env` (`SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`). With the
provided `.env` defaults:

- URL: `/admin/login`
- Email: `admin@dentalclinic.local`
- Password: `ChangeMe!123`

**Change this password immediately in any real deployment** — either by adding
a "change password" flow before going live, or by updating the user's
`passwordHash` directly via `prisma studio` with a freshly bcrypt-hashed value.

## 6. Environment Variables

See `.env.example`. Required:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Session signing secret — generate with `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Public base URL of the deployed app |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` | Used once by `prisma/seed.ts` to create the first admin account |

`.env` is git-ignored; never commit real secrets. `.env.example` documents the
shape without real values.

## 7. How to Run the Application

```bash
npm install
cp .env.example .env        # then fill in real values
npm run db:migrate          # creates tables
npm run db:seed             # creates the admin account + setting placeholders
npm run dev                 # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## 8. How to Run the Database

Any PostgreSQL 14+ instance works. Locally:

```bash
# Debian/Ubuntu example
sudo service postgresql start
sudo -u postgres psql -c "CREATE USER dental_app WITH PASSWORD 'change-me' CREATEDB;"
sudo -u postgres psql -c "CREATE DATABASE dental_clinic OWNER dental_app;"
```

Then point `DATABASE_URL` at it and run `npm run db:migrate`. `npm run db:studio`
opens Prisma Studio for browsing/editing data directly.

## 9. How to Add the Real Clinic Images

There is no file-upload pipeline yet — images are referenced by URL. To add a
real photo:

1. Host the image (e.g. a private S3/Cloudinary bucket, or any HTTPS host).
2. In the admin dashboard → **Services** or **Gallery**, paste the image URL
   and required alt text, then save.
3. The photo replaces the corresponding dashed-border "Awaiting official
   photograph" placeholder automatically on the public site — no code changes
   or redeploys needed.

`next.config.ts` currently allows any HTTPS image host for optimization
(`remotePatterns: [{ protocol: "https", hostname: "**" }]`); tighten this to
your specific image host(s) once one is chosen, for defense in depth.

## 10. How to Update Clinic Information

Admin dashboard → **Clinic Settings** (`/admin/settings`): clinic name, dentist
name/experience/past position/biography, hero headline, phone, email, address,
opening hours, and Google Maps embed URL. Changes appear on the public site
immediately (all public pages render dynamically, not statically cached).

Services, gallery photos, and appointments are managed from their own
dashboard sections. A service or photo only appears publicly once its
"Published" toggle is turned on — nothing goes live automatically.

## 11. How to Deploy the Application

This is a standard Next.js app and can be deployed to any Node.js host
(Vercel, Railway, Render, a VPS, etc.) with a managed PostgreSQL database
(Vercel Postgres, Neon, RDS, etc.). General steps:

1. Provision a PostgreSQL database and set `DATABASE_URL`.
2. Set `NEXTAUTH_SECRET` (strong random value) and `NEXTAUTH_URL` (your real domain).
3. Run `npm run db:deploy` (applies committed migrations without prompting) and `npm run db:seed` once.
4. `npm run build && npm run start`, or let your platform run those via its standard Next.js build pipeline.
5. Put the app behind HTTPS (required for secure cookies to work correctly in production).

No deployment has been performed as part of this task — the app has only been
built and verified to run locally in this environment.

## 12. What Still Needs Real Clinic Information

Nothing below is invented; all of it currently renders as a clearly labeled
placeholder ("TO BE PROVIDED" text, or a dashed-border image/empty-state box)
on the live site, editable from **Admin → Clinic Settings** (or the
Services/Gallery sections):

- Clinic name
- Clinic phone number, email, street address
- Opening hours
- Google Maps embed link
- Dr. Abhiney Puri's official biography
- Dr. Abhiney Puri's professional photograph, and any other clinic/team/facility photographs
- The confirmed list of dental services actually offered, with descriptions and images
- Any patient reviews/testimonials the clinic wants published (none are shown until supplied)
- Any additional qualifications, awards, or affiliations beyond "25+ Years of Experience" and "Ex-Principal, HIDS (Himachal Institute of Dental Sciences)"

## Verified Facts Already in the System

- Dentist name: **Dr. Abhiney Puri** (verified everywhere — see QA notes below)
- Experience: **25+ Years of Experience**
- Past position: **Ex-Principal, HIDS (Himachal Institute of Dental Sciences)**

## QA Notes

- Full-text search of the source tree for common misspellings of the dentist's
  name ("Abhinav Puri", "Abhnav Puri", "Abhnay Puri") returns zero matches.
- `npx tsc --noEmit` and `npx eslint .` both pass with zero errors/warnings.
- `npm run build` produces a clean production build.
- Verified in headless Chromium at desktop (1440px) and mobile (390px)
  viewports: homepage, about, services, gallery, contact, appointment booking
  (end-to-end, including the API call), admin login, admin overview,
  appointments management (status update), services management (create,
  publish, delete), gallery management, and clinic settings — with zero
  browser console errors.
