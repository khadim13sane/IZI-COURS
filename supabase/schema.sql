-- ============================================================================
-- Daraji — Schéma Supabase (PostgreSQL + Row Level Security strict)
-- Optimisé selon les bonnes pratiques Supabase (search_path, initplan, index)
-- ============================================================================

create extension if not exists "pgcrypto";

-- Fonction utilitaire updated_at (search_path figé pour la sécurité)
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 1. PROFILES (profil élève / rôle admin)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null default '',
  last_name text not null default '',
  school text not null default '',
  class_id text not null default '3eme',
  series_id text not null default '',
  series_label text not null default '3ème',
  exam_goal text not null default '',
  xp integer not null default 0 check (xp >= 0),
  data_saver boolean not null default false,
  role text not null default 'student' check (role in ('student', 'teacher', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = user_id and role = 'student');

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and role = (select p.role from public.profiles p where p.user_id = (select auth.uid()))
  );

-- ----------------------------------------------------------------------------
-- 2. LESSON_PROGRESS (leçons terminées, favoris, meilleurs scores quiz)
-- ----------------------------------------------------------------------------
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  completed boolean not null default false,
  is_favorite boolean not null default false,
  best_quiz_score integer check (best_quiz_score >= 0),
  best_quiz_total integer check (best_quiz_total > 0),
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

drop trigger if exists trg_lesson_progress_updated_at on public.lesson_progress;
create trigger trg_lesson_progress_updated_at
  before update on public.lesson_progress
  for each row execute function public.set_updated_at();

alter table public.lesson_progress enable row level security;

create policy "lesson_progress_select_own"
  on public.lesson_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "lesson_progress_insert_own"
  on public.lesson_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "lesson_progress_update_own"
  on public.lesson_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "lesson_progress_delete_own"
  on public.lesson_progress for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- ----------------------------------------------------------------------------
-- 3. TD_PROGRESS (exercices TD traités et corrigés débloqués)
-- ----------------------------------------------------------------------------
create table if not exists public.td_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  td_id text not null,
  completed_exercises integer[] not null default '{}',
  drafts jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  unique (user_id, td_id)
);

drop trigger if exists trg_td_progress_updated_at on public.td_progress;
create trigger trg_td_progress_updated_at
  before update on public.td_progress
  for each row execute function public.set_updated_at();

alter table public.td_progress enable row level security;

create policy "td_progress_select_own"
  on public.td_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "td_progress_insert_own"
  on public.td_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "td_progress_update_own"
  on public.td_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "td_progress_delete_own"
  on public.td_progress for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- ----------------------------------------------------------------------------
-- 4. SUBSCRIPTIONS (Pass Daraji — Wave & Orange Money, sans renouvellement auto)
-- Écriture strictement réservée au serveur (service_role via webhooks)
-- ----------------------------------------------------------------------------
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null check (provider in ('moneroo', 'wave', 'orange_money')),
  plan text not null check (plan in ('monthly', 'quarterly', 'annual')),
  amount_fcfa integer not null check (amount_fcfa > 0),
  status text not null default 'pending' check (status in ('pending', 'active', 'expired', 'failed')),
  external_ref text unique,
  starts_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Migration pour une base existante (contrainte créée avant l'ajout de Moneroo) :
alter table public.subscriptions drop constraint if exists subscriptions_provider_check;
alter table public.subscriptions
  add constraint subscriptions_provider_check check (provider in ('moneroo', 'wave', 'orange_money'));

create index if not exists idx_subscriptions_user_status on public.subscriptions(user_id, status);

drop trigger if exists trg_subscriptions_updated_at on public.subscriptions;
create trigger trg_subscriptions_updated_at
  before update on public.subscriptions
  for each row execute function public.set_updated_at();

alter table public.subscriptions enable row level security;

create policy "subscriptions_select_own"
  on public.subscriptions for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Aucune policy INSERT/UPDATE/DELETE pour les utilisateurs finaux :
-- seul le backend Vercel (SUPABASE_SERVICE_ROLE_KEY) peut créer/activer un abonnement.

-- ----------------------------------------------------------------------------
-- 5. AI_USAGE_DAILY (quota journalier Assistant Daraji par utilisateur)
-- Lecture propre par l'élève, écriture côté serveur uniquement (/api/ai-chat)
-- ----------------------------------------------------------------------------
create table if not exists public.ai_usage_daily (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  usage_date date not null default current_date,
  message_count integer not null default 0 check (message_count >= 0),
  updated_at timestamptz not null default now(),
  unique (user_id, usage_date)
);

drop trigger if exists trg_ai_usage_updated_at on public.ai_usage_daily;
create trigger trg_ai_usage_updated_at
  before update on public.ai_usage_daily
  for each row execute function public.set_updated_at();

alter table public.ai_usage_daily enable row level security;

create policy "ai_usage_select_own"
  on public.ai_usage_daily for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- ----------------------------------------------------------------------------
-- 6. FEATURED_ITEMS (Section "À la une" filtrable par classe)
-- Lecture publique ; écriture réservée aux comptes role = 'admin' (ou service_role)
-- ----------------------------------------------------------------------------
create table if not exists public.featured_items (
  id uuid primary key default gen_random_uuid(),
  class_id text not null,
  lesson_id text not null,
  tag text not null,
  title text not null,
  description text not null default '',
  image_url text not null default './assets/images/exam-prep.jpg',
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_featured_class_active on public.featured_items(class_id, is_active, display_order);

drop trigger if exists trg_featured_items_updated_at on public.featured_items;
create trigger trg_featured_items_updated_at
  before update on public.featured_items
  for each row execute function public.set_updated_at();

alter table public.featured_items enable row level security;

create policy "featured_select_public"
  on public.featured_items for select
  to anon, authenticated
  using (is_active = true);

create policy "featured_admin_insert"
  on public.featured_items for insert
  to authenticated
  with check (
    exists (select 1 from public.profiles p where p.user_id = (select auth.uid()) and p.role = 'admin')
  );

create policy "featured_admin_update"
  on public.featured_items for update
  to authenticated
  using (
    exists (select 1 from public.profiles p where p.user_id = (select auth.uid()) and p.role = 'admin')
  )
  with check (
    exists (select 1 from public.profiles p where p.user_id = (select auth.uid()) and p.role = 'admin')
  );

create policy "featured_admin_delete"
  on public.featured_items for delete
  to authenticated
  using (
    exists (select 1 from public.profiles p where p.user_id = (select auth.uid()) and p.role = 'admin')
  );

-- ----------------------------------------------------------------------------
-- 7. TRIGGER AUTO-PROFIL & TABLES FULL-STACK (Dissertations, Examens, Devoirs)
-- ----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (user_id, first_name, role)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'first_name', ''), 'student')
  on conflict (user_id) do nothing;
  return new;
end;
$$;

revoke all on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create table if not exists public.dissertation_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  annale_id text not null,
  unlocked boolean not null default false,
  draft text not null default '',
  on_paper boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (user_id, annale_id)
);

drop trigger if exists trg_dissertation_progress_updated_at on public.dissertation_progress;
create trigger trg_dissertation_progress_updated_at
  before update on public.dissertation_progress
  for each row execute function public.set_updated_at();

alter table public.dissertation_progress enable row level security;

create policy "dissertation_progress_select_own"
  on public.dissertation_progress for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "dissertation_progress_insert_own"
  on public.dissertation_progress for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "dissertation_progress_update_own"
  on public.dissertation_progress for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "dissertation_progress_delete_own"
  on public.dissertation_progress for delete to authenticated
  using ((select auth.uid()) = user_id);

create table if not exists public.mock_exam_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  exam_level text not null default 'BFEM',
  subject text not null,
  format text not null default 'express',
  score_on_20 numeric(4,2) not null check (score_on_20 >= 0 and score_on_20 <= 20),
  mention text not null default '',
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_mock_exam_results_user on public.mock_exam_results(user_id, created_at desc);

alter table public.mock_exam_results enable row level security;

create policy "mock_exam_results_select_own"
  on public.mock_exam_results for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "mock_exam_results_insert_own"
  on public.mock_exam_results for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "mock_exam_results_delete_own"
  on public.mock_exam_results for delete to authenticated
  using ((select auth.uid()) = user_id);

create table if not exists public.teacher_assignments (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  teacher_user_id uuid references auth.users(id) on delete set null,
  teacher_name text not null,
  class_name text not null,
  class_id text not null,
  subject_id text not null,
  lesson_ids text[] not null default '{}',
  question_count integer not null default 5 check (question_count between 1 and 30),
  due_date text not null default '',
  created_at timestamptz not null default now()
);

alter table public.teacher_assignments enable row level security;

create policy "teacher_assignments_select_by_code"
  on public.teacher_assignments for select to anon, authenticated
  using (true);

create policy "teacher_assignments_insert_valid"
  on public.teacher_assignments for insert to anon, authenticated
  with check (
    char_length(trim(teacher_name)) >= 2
    and char_length(trim(code)) >= 4
    and (teacher_user_id is null or teacher_user_id = (select auth.uid()))
  );

create policy "teacher_assignments_delete_own"
  on public.teacher_assignments for delete to authenticated
  using ((select auth.uid()) = teacher_user_id);

create table if not exists public.assignment_submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.teacher_assignments(id) on delete cascade,
  student_user_id uuid references auth.users(id) on delete set null,
  student_name text not null,
  score integer not null check (score >= 0),
  total integer not null check (total > 0 and score <= total),
  missed_questions text[] not null default '{}',
  submitted_at timestamptz not null default now()
);

create index if not exists idx_assignment_submissions_assignment on public.assignment_submissions(assignment_id, submitted_at desc);

alter table public.assignment_submissions enable row level security;

create policy "assignment_submissions_select_all"
  on public.assignment_submissions for select to anon, authenticated
  using (true);

create policy "assignment_submissions_insert_valid"
  on public.assignment_submissions for insert to anon, authenticated
  with check (
    char_length(trim(student_name)) >= 2
    and (student_user_id is null or student_user_id = (select auth.uid()))
  );
