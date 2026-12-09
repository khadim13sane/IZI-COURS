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
  provider text not null check (provider in ('wave', 'orange_money')),
  plan text not null check (plan in ('monthly', 'quarterly', 'annual')),
  amount_fcfa integer not null check (amount_fcfa > 0),
  status text not null default 'pending' check (status in ('pending', 'active', 'expired', 'failed')),
  external_ref text unique,
  starts_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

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
