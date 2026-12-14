-- =====================================================================
-- KEM PLATFORM - SUPABASE BACKEND SCHEMA & ROW LEVEL SECURITY (RLS)
-- Huong dan: Dan toan bo file nay vao Supabase -> SQL Editor -> Run
-- =====================================================================

-- 1. Bang ho so nguoi dung (gan lien voi Supabase Auth)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  role text not null default 'student' check (role in ('student', 'tutor', 'admin')),
  campus text default 'Cơ sở Tân Thuận',
  major text default 'Quản trị kinh doanh',
  created_at timestamptz not null default now()
);

-- Tu dong tao profile khi nguoi dung dang ky tai khoan moi
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  requested_role text;
begin
  -- Chi cho phep tu dang ky la student hoac tutor (khong cho phep tu chon admin tu FE)
  requested_role := coalesce(new.raw_user_meta_data->>'role', 'student');
  if requested_role not in ('student', 'tutor') then
    requested_role := 'student';
  end if;

  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    requested_role
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Ham kiem tra quyen admin phia Backend
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- 2. Bang dat lich & giu hoc phi (Bookings)
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  student_name text not null,
  tutor_id text not null,
  tutor_user_id uuid references public.profiles(id) on delete set null,
  tutor_name text not null,
  subject text not null,
  format text not null,
  mode text not null,
  campus text not null,
  session_date date not null,
  start_time text not null,
  end_time text not null,
  price integer not null,
  commission_rate integer not null default 14,
  status text not null default 'escrow_held'
    check (status in ('pending', 'escrow_held', 'confirmed', 'completed', 'refund_requested', 'refunded', 'cancelled')),
  rating integer check (rating between 1 and 5),
  review_text text,
  note text,
  created_at timestamptz not null default now()
);

-- 3. Bang tin nhan truc tiep giua Nguoi hoc va Nguoi huong dan
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id) on delete cascade,
  sender_name text not null,
  sender_role text not null,
  tutor_id text not null,
  tutor_name text not null,
  content text not null,
  created_at timestamptz not null default now()
);

-- 4. Bang ho so xac minh diem hoc phan cua Nguoi huong dan
create table if not exists public.tutor_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  full_name text not null,
  email text not null,
  subject text not null,
  major text not null,
  campus text not null,
  course_score numeric(3,1) not null,
  gpa numeric(3,2),
  proposed_fee_11 integer not null default 130000,
  proof_note text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_note text,
  created_at timestamptz not null default now()
);

-- 5. Bang bao cao ru hoc rieng & yeu cau hoan tien
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  reporter_name text not null,
  booking_id uuid references public.bookings(id) on delete set null,
  tutor_name text not null,
  report_type text not null check (report_type in ('off_platform', 'refund')),
  reason text not null,
  status text not null default 'open' check (status in ('open', 'resolved', 'dismissed')),
  admin_resolution text,
  created_at timestamptz not null default now()
);

-- =====================================================================
-- BAT ROW LEVEL SECURITY (RLS) - BAO MAT TREN BACKEND
-- =====================================================================

alter table public.profiles enable row level security;
alter table public.bookings enable row level security;
alter table public.messages enable row level security;
alter table public.tutor_applications enable row level security;
alter table public.reports enable row level security;

-- Profiles policies
create policy "Users view own profile or admin views all"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users update own basic info"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

-- Bookings policies
create policy "Users view related bookings or admin views all"
  on public.bookings for select
  using (auth.uid() = student_id or auth.uid() = tutor_user_id or public.is_admin());

create policy "Authenticated users can create bookings"
  on public.bookings for insert
  with check (auth.uid() = student_id);

create policy "Participants or admin can update bookings"
  on public.bookings for update
  using (auth.uid() = student_id or auth.uid() = tutor_user_id or public.is_admin());

-- Messages policies
create policy "Users view own messages or admin views all"
  on public.messages for select
  using (auth.uid() = sender_id or public.is_admin());

create policy "Users insert own messages"
  on public.messages for insert
  with check (auth.uid() = sender_id);

-- Tutor applications policies
create policy "Users view own applications or admin views all"
  on public.tutor_applications for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Users submit own tutor application"
  on public.tutor_applications for insert
  with check (auth.uid() = user_id);

create policy "Only admin updates tutor applications"
  on public.tutor_applications for update
  using (public.is_admin());

-- Reports policies
create policy "Users view own reports or admin views all"
  on public.reports for select
  using (auth.uid() = reporter_id or public.is_admin());

create policy "Users create reports"
  on public.reports for insert
  with check (auth.uid() = reporter_id);

create policy "Only admin updates reports"
  on public.reports for update
  using (public.is_admin());

-- =====================================================================
-- CAP QUYEN ADMIN TREN BACKEND (CHAY SAU KHI TAO TAI KHOAN ADMIN)
-- Vi du: sau khi dang ky tai khoan admin@kem.ufm.vn tren web hoac
-- trong Supabase Authentication -> Users, chay lenh sau trong SQL Editor:
--
--   update public.profiles set role = 'admin' where email = 'admin@kem.ufm.vn';
-- =====================================================================
