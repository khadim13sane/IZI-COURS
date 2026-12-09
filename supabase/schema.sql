-- ============================================================================
-- Daraji — Schéma Supabase (PostgreSQL + Row Level Security strict)
-- Exécuter dans le SQL Editor de Supabase (Projet > SQL Editor > New query)
-- ============================================================================

create extension if not exists "pgcrypto";

-- Fonction utilitaire updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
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

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = user_id);

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = user_id and role = 'student');

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id and role = (select p.role from public.profiles p where p.user_id = auth.uid()));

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

create index if not exists idx_lesson_progress_user on public.lesson_progress(user_id);

create trigger trg_lesson_progress_updated_at
  before update on public.lesson_progress
  for each row execute function public.set_updated_at();

alter table public.lesson_progress enable row level security;

create policy "lesson_progress_select_own"
  on public.lesson_progress for select
  using (auth.uid() = user_id);

create policy "lesson_progress_insert_own"
  on public.lesson_progress for insert
  with check (auth.uid() = user_id);

create policy "lesson_progress_update_own"
  on public.lesson_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "lesson_progress_delete_own"
  on public.lesson_progress for delete
  using (auth.uid() = user_id);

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

create index if not exists idx_td_progress_user on public.td_progress(user_id);

create trigger trg_td_progress_updated_at
  before update on public.td_progress
  for each row execute function public.set_updated_at();

alter table public.td_progress enable row level security;

create policy "td_progress_select_own"
  on public.td_progress for select
  using (auth.uid() = user_id);

create policy "td_progress_insert_own"
  on public.td_progress for insert
  with check (auth.uid() = user_id);

create policy "td_progress_update_own"
  on public.td_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "td_progress_delete_own"
  on public.td_progress for delete
  using (auth.uid() = user_id);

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

create trigger trg_subscriptions_updated_at
  before update on public.subscriptions
  for each row execute function public.set_updated_at();

alter table public.subscriptions enable row level security;

create policy "subscriptions_select_own"
  on public.subscriptions for select
  using (auth.uid() = user_id);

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

create index if not exists idx_ai_usage_user_date on public.ai_usage_daily(user_id, usage_date);

create trigger trg_ai_usage_updated_at
  before update on public.ai_usage_daily
  for each row execute function public.set_updated_at();

alter table public.ai_usage_daily enable row level security;

create policy "ai_usage_select_own"
  on public.ai_usage_daily for select
  using (auth.uid() = user_id);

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

create trigger trg_featured_items_updated_at
  before update on public.featured_items
  for each row execute function public.set_updated_at();

alter table public.featured_items enable row level security;

create policy "featured_select_public"
  on public.featured_items for select
  using (is_active = true);

create policy "featured_admin_insert"
  on public.featured_items for insert
  with check (
    exists (select 1 from public.profiles p where p.user_id = auth.uid() and p.role = 'admin')
  );

create policy "featured_admin_update"
  on public.featured_items for update
  using (
    exists (select 1 from public.profiles p where p.user_id = auth.uid() and p.role = 'admin')
  )
  with check (
    exists (select 1 from public.profiles p where p.user_id = auth.uid() and p.role = 'admin')
  );

create policy "featured_admin_delete"
  on public.featured_items for delete
  using (
    exists (select 1 from public.profiles p where p.user_id = auth.uid() and p.role = 'admin')
  );
