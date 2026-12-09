# Aetheron premium transformation — implementation notes

## Implemented and working without external services

- **Innovation Lab** (`/lab`): four interactive, browser-only demonstrations — a
  clickable neural network with a signal animation, a sample-data dashboard with
  metric switching, an automation runner, and a request-architecture explorer.
  Each is labelled as an illustrative simulation.
- **Technology stack** (`/technology`): nine disciplines, per-tool notes, use
  cases and a copyable shortlist (`src/data/stack.ts`).
- **Technology Radar** (`/radar`): eight editorial domains with Adopt / Trial /
  Assess / Hold positions, three items per domain and links to related journal
  articles (`src/data/radar.ts`). Explicitly separated from service claims.
- **Case-study explorer** (`/work`): filters for Artificial Intelligence,
  FinTech, Web Development, Mobile Applications, Data Analytics, Enterprise
  Solutions, Automation and Cloud Computing. Projects carry a `categories` array.
- **Project estimator** (`/estimate`): five validated steps, a deterministic
  indicative range, duration, breakdown, local draft, copy/download/email, and
  an optional "Send brief" action that persists through `/api/inquiry`.
- **Process** (`/process`): activities and deliverables per stage.
- **Aetheron Guide**: floating assistant with quick prompts, loading/error
  states, contact fallback and a server-side OpenAI endpoint.
- **Contact form** (`/contact`): posts to `/api/inquiry`; when the backend is not
  configured it says plainly that nothing was sent.

## Implemented but requiring configuration

These features have real server-side code, validation and database policies, but
cannot operate until accounts and keys exist. They never fake success.

### Booking (`/book`, `api/booking.js`)
- Timezone-aware slot display from an explicit example schedule
  (`src/data/booking.ts`); 30-minute slots, weekdays, 09:00–16:00 UTC.
- Server validation repeats the slot rules, checks same-origin, rate-limits.
- Stores requests in `bookings`; a partial unique index rejects duplicate active
  slots, returning `409`.
- Optional Resend notification when `RESEND_API_KEY` and
  `BOOKING_NOTIFICATION_EMAIL` are set.
- Without storage configuration the endpoint returns `503` and the UI states that
  nothing was sent. No calendar provider is integrated; confirmation is manual.

### Client portal (`/portal`, `api/portal/login.js`)
- Credentials are verified by Supabase Auth on the server. The access token is
  stored in an HttpOnly, SameSite=Lax cookie (Secure on Vercel); no token or
  password is put in browser storage.
- Projects, milestones and documents are read with the service role, filtered by
  the verified user id — never by a client-supplied id.
- Database RLS policies independently restrict each client to their own rows.
- Sessions last one hour and there is no refresh-token rotation yet; signing in
  again is required after expiry.
- There is no public account creation and no admin UI. Administrators create
  users and assign `projects.client_id` in Supabase.

### Inquiry persistence (`api/inquiry.js`)
- Stores contact and estimator briefs in `inquiries` with server validation and
  a best-effort per-instance rate limit (5/minute).
- Optional Resend notification to `INQUIRY_NOTIFICATION_EMAIL` (falls back to
  `BOOKING_NOTIFICATION_EMAIL`).

## Setup

1. Create a Supabase project you own.
2. Run `supabase/schema.sql` in the SQL editor. It creates `projects`,
   `milestones`, `documents`, `bookings`, `inquiries`, `jobs`, `applications`,
   constraints and RLS policies.
3. Optionally create private Storage buckets `documents` and `resumes`.
4. Add these server-only variables in Vercel → Settings → Environment Variables
   (never prefix them with `VITE_`):
   `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
   `OPENAI_API_KEY` (assistant), and optionally `RESEND_API_KEY`,
   `RESEND_FROM`, `BOOKING_NOTIFICATION_EMAIL`, `INQUIRY_NOTIFICATION_EMAIL`.
5. Create client users in Supabase Authentication, then insert `projects` rows
   with `client_id` set to the user's UUID plus milestones and documents.
6. For an administrator, set `app_metadata.role = "admin"` on the user. The
   policies grant admins read access; no admin interface is included yet.
7. Redeploy. `vercel.json` now excludes `/api/*` from the SPA rewrite.

Verify on a deployed preview (not just locally): submit an inquiry, request a
booking twice for the same slot, sign in with a client account, confirm a second
account cannot see the first account's projects, and sign out.

## Not implemented

- Calendar-provider sync (Google/Outlook) and automatic meeting creation.
- Admin interface for projects, milestones, bookings, jobs or applications.
- Job application persistence and resume upload endpoint. The careers form and
  file selection remain labelled local previews.
- Email confirmation to the visitor (only internal notification is wired).
- Database-managed journal, jobs, pricing rules or site content.
- Refresh-token rotation, MFA enrolment, password reset UI and account lifecycle.
- Admin API endpoints; role claims exist in the schema but no admin routes.
- A real 3D globe. The existing interactive 2D global-presence map remains.
- Real company metrics. Existing dashboard and world data are labelled
  illustrative.

## Security notes

- Every API route validates method, same-origin requests and payload shape.
- Rate limiting is in-memory per serverless instance. Replace it with Upstash
  Redis, Vercel KV or a database-backed limiter before real traffic.
- No secret is included in client code. `.env.example` contains placeholders.
- Portal reads use the service role only after verifying the Supabase access
  token; RLS remains enabled as defence in depth.
- Do not weaken RLS or expose the service-role key to fix a query.

## Completion pass 2 — careers applications, admin console, calendar

### Job applications with resume upload
- `api/apply.js` validates name, email, note, role and an optional resume
  (PDF/DOC/DOCX, 2.5 MB maximum) server-side, rate-limits per IP and rejects
  cross-origin posts.
- Resumes are uploaded with the service role to the **private** `resumes`
  bucket in Supabase Storage; the bucket is never public. If the bucket is
  missing the endpoint returns `503 storage_bucket_missing` and stores nothing.
- `applications` rows record the role label, note and resume path. Optional
  Resend notification goes to `INQUIRY_NOTIFICATION_EMAIL` (or booking).
- The careers landing page and each sample role page now use the shared
  `ApplicationForm` component. When the backend is unconfigured the form says
  plainly that nothing was sent.

### Administrator console
- `/admin` (not linked in public navigation, excluded by `robots.txt`, and
  marked `noindex` at runtime) provides a password gate and three data views:
  enquiries, bookings and applications.
- `api/admin/login.js` compares `ADMIN_PASSWORD` in constant time, then sets a
  signed, expiring HttpOnly `aetheron_admin` cookie using
  `ADMIN_SESSION_SECRET`. `GET` reports whether a session exists; `DELETE`
  clears it. Without both variables the console reports "not configured".
- `api/admin/data.js` requires a valid session signature, reads with the
  service role, and returns at most 100 enquiries/bookings and 50
  applications. Resume links are generated as 10-minute signed URLs.
- Booking requests can be marked `confirmed` or `cancelled` from the console;
  only those two values are accepted. Requests are enumerated explicitly and
  UUID-validated.

### Calendar sync (standard .ics)
- A stored booking response now includes a signed `calendarUrl`.
  `api/booking/calendar.js` verifies the HMAC token (booking id + expiry,
  signed with `CALENDAR_TOKEN_SECRET` or the service-role key), reads that
  booking, and returns a `text/calendar` event with a 30-minute reminder.
- The booking confirmation shows "Add to your calendar (.ics)" only when the
  server issued a token. This is genuine one-way calendar import, not a
  Google/Outlook API integration; two-way provider sync remains unconfigured.
- Cancelled bookings return `410`, invalid or expired tokens `403`, and no
  booking ids are guessable without the signature.

### Setup additions
- Run `supabase/schema.sql` (it now also creates the private `resumes` and
  `documents` buckets and adds the `applications.role` column).
- Set `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` and optionally
  `CALENDAR_TOKEN_SECRET` alongside the existing Supabase/Resend variables.
- These flows are implemented but **not executed against a live Supabase
  project** here: no credentials were provided. Local smoke tests cover the
  unconfigured states, admin password comparison and cookie issuing, invalid
  calendar tokens, and .ics generation against a mocked Supabase response.
