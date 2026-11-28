# A+ Academy — Tutoring Website & Management Portal

**Tagline:** *Confidence. Knowledge. Results.*  
**Stack:** Next.js (App Router) • TypeScript • Tailwind CSS • Supabase PostgreSQL & Auth • Netlify

---

## 1. Features

### Public Website
- **Home (`/`)**: Hero section, A+ Academy branding, founder graduation photograph, tutoring benefits, subject highlights, package highlights, and WhatsApp integration (`27827353407`).
- **Subjects (`/subjects`)**: Grades 7–9 (*Mathematics*, *Natural Sciences*) and Grades 10–12 (*Mathematics*, *Physical Sciences*, *Life Sciences*, *Geography*), plus custom subject requests.
- **Tutoring Packages (`/packages`)**:
  - One-on-One: Pay as you go (`R170/hr`), 6 hours (`R900/month`), 12 hours (`R1,620/month`), 16 hours (`R1,920/month`)
  - Group Tutoring: `R800` per learner per month (`8 hours/month`)
- **About the Founder (`/about`)**: Austin Mthombeni — two-time Wits graduate (BSc Computer Science, BSc Honours in Computer Science), three years of tutoring experience.
- **Contact (`/contact`)**: Phone (`082 735 3407`), WhatsApp CTA, and online enquiry form saved to Supabase `enquiries`.

### Protected Staff Portal (`/admin`)
- **No public registration**: Only accounts provisioned in Supabase Auth with an active `public.profiles` row can sign in at `/admin/login`.
- **Administrator (`role = 'admin'`)**:
  - **Overview (`/admin`)**: Total students, new enquiries, pending bookings, confirmed bookings, active packages.
  - **Students (`/admin/students`)**: Add, edit, delete students, assign tutoring packages, and track hours allocated/used/remaining.
  - **Enquiries (`/admin/enquiries`)**: View enquiries and update status (`New`, `Contacted`, `Converted`, `Rejected`).
  - **Bookings (`/admin/bookings`)**: Schedule sessions, update/cancel bookings, and view remaining hours.
  - **Packages (`/admin/packages`)**: Edit descriptions/prices and activate/deactivate packages.
  - **Subjects (`/admin/subjects`)**: Add/edit subjects and assign grade ranges.
- **Tutor (`role = 'tutor'`)**:
  - Scoped strictly to **Tutor Workspace (`/admin/tutor`)**: view learners' remaining hours and record completed lessons (atomically deducting `hours_taught` via `record_lesson`).

---

## 2. Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your Supabase project credentials:
   ```bash
   cp .env.example .env.local
   ```
   Set:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   > Never commit `.env.local` or expose `SUPABASE_SERVICE_ROLE_KEY` in frontend code.
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Run automated tests, lint, and production build:
   ```bash
   npm test
   npm run lint
   npm run build
   ```

---

## 3. Supabase Database Setup

1. Create a new Supabase project.
2. In the **SQL Editor**, run the migration file:
   - [`supabase/migrations/0001_initial_schema.sql`](supabase/migrations/0001_initial_schema.sql)
3. Run the seed script to populate default subjects and tutoring packages:
   - [`supabase/seed.sql`](supabase/seed.sql)

---

## 4. Creating the First Administrator Securely

Public sign-up is disabled. Create your first administrator directly in Supabase:

1. In **Supabase Dashboard → Authentication → Users**, click **Add user → Create new user** and enter Austin's email and a strong password. Copy the generated user **UUID**.
2. In **Supabase SQL Editor**, insert the matching profile row:
   ```sql
   insert into public.profiles (id, role, full_name, email, phone, is_active)
   values (
     'PASTE-AUTH-USER-UUID-HERE',
     'admin',
     'Austin Mthombeni',
     'admin@aplusacademy.co.za',
     '0827353407',
     true
   );
   ```
3. To add a **Tutor** with scoped access (recording lessons and viewing learner hours remaining only), create their auth user in Supabase and insert a profile with `role = 'tutor'`.

---

## 5. Deploying to Netlify via GitHub

1. Push this repository to GitHub (`.env.local` is ignored by `.gitignore`).
2. In **Netlify**, select **Add new site → Import an existing project** and connect your GitHub repository.
3. Netlify will automatically detect `netlify.toml` (`npm run build`).
4. Under **Site configuration → Environment variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Trigger a deploy and use your `*.netlify.app` subdomain (or attach a custom domain later).
