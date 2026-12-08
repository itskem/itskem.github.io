-- =====================================================================
-- BO SUNG: DOI ANH DAI DIEN (AVATAR) & KIEM DUYET DOI HO TEN NGUOI HUONG DAN
-- Dan file nay vao Supabase -> SQL Editor -> Run (an toan, khong xoa du lieu cu)
-- =====================================================================

-- 1. Them cot avatar_url vao bang profiles
alter table public.profiles
  add column if not exists avatar_url text;

-- 2. Cap nhat quyen update bang profiles:
--    - Nguoi hoc tu sua thong tin co ban (gom ten, avatar, nganh, co so)
--    - Nguoi huong dan chi sua truc tiep avatar, nganh, co so (doi ho ten phai qua Admin duyet)
--    - Admin duoc quyen cap nhat ho ten khi duyet yeu cau
drop policy if exists "Users update own basic info" on public.profiles;
drop policy if exists "Users update own profile with tutor name lock" on public.profiles;

create policy "Users update own profile with tutor name lock"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin())
  with check (
    public.is_admin()
    or (
      auth.uid() = id
      and role = (select p.role from public.profiles p where p.id = auth.uid())
      and (
        role <> 'tutor'
        or full_name = (select p.full_name from public.profiles p where p.id = auth.uid())
      )
    )
  );

-- 3. Bang yeu cau doi ho ten cua Nguoi huong dan (cho Admin kiem duyet)
create table if not exists public.profile_change_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  email text not null,
  current_name text not null,
  requested_name text not null,
  reason text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_note text,
  created_at timestamptz not null default now()
);

alter table public.profile_change_requests enable row level security;

drop policy if exists "Users view own name requests or admin views all" on public.profile_change_requests;
create policy "Users view own name requests or admin views all"
  on public.profile_change_requests for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Tutors create own name change request" on public.profile_change_requests;
create policy "Tutors create own name change request"
  on public.profile_change_requests for insert
  with check (auth.uid() = user_id);

drop policy if exists "Only admin updates name change requests" on public.profile_change_requests;
create policy "Only admin updates name change requests"
  on public.profile_change_requests for update
  using (public.is_admin());
