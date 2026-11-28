-- A+ Academy Initial Database Schema & Row Level Security
-- Requires PostgreSQL 15+ (Supabase)

create extension if not exists "pgcrypto";

-- ============================================================================
-- 1. PROFILES (Admins & Tutors — no public self-registration)
-- ============================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'tutor')),
  full_name text not null,
  email text not null unique,
  phone text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_role on public.profiles(role);

-- ============================================================================
-- 2. SUBJECTS
-- ============================================================================
create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  grade_range text not null check (grade_range in ('Grades 7–9', 'Grades 10–12', 'Other')),
  description text not null default '',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint uq_subjects_name_grade unique (name, grade_range)
);

create index if not exists idx_subjects_grade_range on public.subjects(grade_range);
create index if not exists idx_subjects_active on public.subjects(is_active);

-- ============================================================================
-- 3. TUTORING PACKAGES
-- ============================================================================
create table if not exists public.tutoring_packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  package_type text not null check (package_type in ('one-on-one', 'group')),
  price_amount numeric(10, 2) not null check (price_amount >= 0),
  billing_cycle text not null check (billing_cycle in ('per hour', 'per month')),
  hours_included integer check (hours_included is null or hours_included >= 0),
  description text not null default '',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_packages_active on public.tutoring_packages(is_active);

-- ============================================================================
-- 4. STUDENTS
-- ============================================================================
create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  grade text not null,
  parent_name text not null,
  parent_phone text not null,
  parent_email text,
  package_id uuid references public.tutoring_packages(id) on delete set null,
  hours_allocated numeric(6, 2) not null default 0 check (hours_allocated >= 0),
  hours_used numeric(6, 2) not null default 0 check (hours_used >= 0),
  hours_remaining numeric(6, 2) generated always as (greatest(hours_allocated - hours_used, 0)) stored,
  notes text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_students_package_id on public.students(package_id);
create index if not exists idx_students_active on public.students(is_active);

-- ============================================================================
-- 5. ENQUIRIES
-- ============================================================================
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  grade text not null,
  subject_name text not null,
  preferred_package text not null,
  message text not null,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Converted', 'Rejected')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status on public.enquiries(status);
create index if not exists idx_enquiries_created_at on public.enquiries(created_at desc);

-- ============================================================================
-- 6. BOOKINGS
-- ============================================================================
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  tutor_id uuid references public.profiles(id) on delete set null,
  scheduled_at timestamptz not null,
  duration_hours numeric(4, 2) not null default 1 check (duration_hours > 0 and duration_hours <= 8),
  status text not null default 'Pending' check (status in ('Pending', 'Confirmed', 'Completed', 'Cancelled')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_bookings_student_id on public.bookings(student_id);
create index if not exists idx_bookings_tutor_id on public.bookings(tutor_id);
create index if not exists idx_bookings_scheduled_at on public.bookings(scheduled_at);
create index if not exists idx_bookings_status on public.bookings(status);

-- ============================================================================
-- 7. LESSONS (Recorded lessons that deduct from student's remaining hours)
-- ============================================================================
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  booking_id uuid references public.bookings(id) on delete set null,
  subject_id uuid references public.subjects(id) on delete set null,
  tutor_id uuid not null references public.profiles(id) on delete restrict,
  lesson_date date not null default current_date,
  hours_taught numeric(4, 2) not null check (hours_taught > 0 and hours_taught <= 8),
  topic_covered text not null,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists idx_lessons_student_id on public.lessons(student_id);
create index if not exists idx_lessons_tutor_id on public.lessons(tutor_id);
create index if not exists idx_lessons_date on public.lessons(lesson_date desc);

-- ============================================================================
-- UPDATED_AT TRIGGER HELPER
-- ============================================================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists trg_subjects_updated_at on public.subjects;
create trigger trg_subjects_updated_at before update on public.subjects
  for each row execute function public.set_updated_at();

drop trigger if exists trg_packages_updated_at on public.tutoring_packages;
create trigger trg_packages_updated_at before update on public.tutoring_packages
  for each row execute function public.set_updated_at();

drop trigger if exists trg_students_updated_at on public.students;
create trigger trg_students_updated_at before update on public.students
  for each row execute function public.set_updated_at();

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at before update on public.enquiries
  for each row execute function public.set_updated_at();

drop trigger if exists trg_bookings_updated_at on public.bookings;
create trigger trg_bookings_updated_at before update on public.bookings
  for each row execute function public.set_updated_at();

-- ============================================================================
-- ROLE HELPER FUNCTIONS (SECURITY DEFINER)
-- ============================================================================
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role = 'admin'
      and is_active = true
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role in ('admin', 'tutor')
      and is_active = true
  );
$$;

-- ============================================================================
-- ATOMIC LESSON RECORDING RPC (Accessible to Admins & Tutors)
-- ============================================================================
create or replace function public.record_lesson(
  p_student_id uuid,
  p_subject_id uuid,
  p_hours_taught numeric,
  p_topic_covered text,
  p_lesson_date date default current_date,
  p_booking_id uuid default null,
  p_notes text default null
)
returns public.lessons
language plpgsql
security definer
set search_path = public
as $$
declare
  v_lesson public.lessons;
  v_uid uuid := auth.uid();
begin
  if v_uid is null or not public.is_staff() then
    raise exception 'Unauthorized: only active staff may record lessons.';
  end if;

  if p_hours_taught is null or p_hours_taught <= 0 or p_hours_taught > 8 then
    raise exception 'Invalid hours_taught: must be between 0 and 8.';
  end if;

  insert into public.lessons (
    student_id,
    booking_id,
    subject_id,
    tutor_id,
    lesson_date,
    hours_taught,
    topic_covered,
    notes
  )
  values (
    p_student_id,
    p_booking_id,
    p_subject_id,
    v_uid,
    coalesce(p_lesson_date, current_date),
    p_hours_taught,
    trim(p_topic_covered),
    p_notes
  )
  returning * into v_lesson;

  update public.students
  set hours_used = hours_used + p_hours_taught
  where id = p_student_id;

  if p_booking_id is not null then
    update public.bookings
    set status = 'Completed'
    where id = p_booking_id;
  end if;

  return v_lesson;
end;
$$;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.subjects enable row level security;
alter table public.tutoring_packages enable row level security;
alter table public.students enable row level security;
alter table public.enquiries enable row level security;
alter table public.bookings enable row level security;
alter table public.lessons enable row level security;

-- PROFILES
create policy "Staff can read own profile"
  on public.profiles for select
  using (id = auth.uid() or public.is_admin());

create policy "Admins manage profiles"
  on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

-- SUBJECTS
create policy "Public can view active subjects"
  on public.subjects for select
  using (is_active = true or public.is_staff());

create policy "Admins manage subjects"
  on public.subjects for all
  using (public.is_admin())
  with check (public.is_admin());

-- TUTORING PACKAGES
create policy "Public can view active packages"
  on public.tutoring_packages for select
  using (is_active = true or public.is_admin());

create policy "Admins manage packages"
  on public.tutoring_packages for all
  using (public.is_admin())
  with check (public.is_admin());

-- STUDENTS
-- Admins have full CRUD; Tutors can only view active students (to see hours remaining & select learner when recording a lesson)
create policy "Admins manage students"
  on public.students for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Tutors can view active students"
  on public.students for select
  using (public.is_staff() and is_active = true);

-- ENQUIRIES
-- Public can submit enquiries (INSERT only); cannot read anyone's enquiries.
create policy "Public can submit enquiries"
  on public.enquiries for insert
  with check (status = 'New');

create policy "Admins manage enquiries"
  on public.enquiries for all
  using (public.is_admin())
  with check (public.is_admin());

-- BOOKINGS
create policy "Admins manage bookings"
  on public.bookings for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Tutors can view upcoming bookings"
  on public.bookings for select
  using (public.is_staff() and status in ('Pending', 'Confirmed'));

-- LESSONS
create policy "Staff can view lessons"
  on public.lessons for select
  using (public.is_staff());

create policy "Staff can insert own lessons"
  on public.lessons for insert
  with check (public.is_staff() and tutor_id = auth.uid());

create policy "Admins manage lessons"
  on public.lessons for all
  using (public.is_admin())
  with check (public.is_admin());
