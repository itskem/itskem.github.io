-- Dong bo co so du lieu voi bai tieu luan (14/12/2026)
-- Bac hoa hong chi tinh theo diem hoc phan, khong dung GPA; hoc phi la muc chung cua nen tang.
-- Chay mot lan trong Supabase: SQL Editor > New query > dan toan bo file nay > Run.

alter table public.tutor_applications alter column gpa drop not null;
alter table public.tutor_applications alter column proposed_fee_11 set default 130000;
alter table public.bookings alter column commission_rate set default 14;
