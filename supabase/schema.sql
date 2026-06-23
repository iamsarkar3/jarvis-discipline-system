-- JARVIS — Supabase/Postgres schema
-- Run this in the Supabase SQL editor before setting VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.

create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  avatar_url text,
  timezone text not null default 'Asia/Kolkata',
  theme text not null default 'light' check (theme in ('light', 'dark', 'system')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.routines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  description text,
  start_time time not null,
  end_time time,
  category text not null default 'Personal Growth',
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high')),
  reminder_minutes integer[] not null default '{10}',
  recurrence text not null default 'daily' check (recurrence in ('once', 'daily', 'weekdays', 'weekends', 'custom')),
  recurrence_days smallint[] not null default '{0,1,2,3,4,5,6}',
  color text not null default '#8877BC',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.routine_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  routine_id uuid not null references public.routines(id) on delete cascade,
  occurred_on date not null,
  status text not null check (status in ('completed', 'skipped', 'missed', 'rescheduled')),
  completed_at timestamptz,
  note text,
  created_at timestamptz not null default now(),
  unique (routine_id, occurred_on)
);

create table public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  category text not null default 'Personal Growth',
  target_value numeric not null check (target_value > 0),
  current_value numeric not null default 0 check (current_value >= 0),
  unit text not null default 'sessions',
  deadline date,
  color text not null default '#8877BC',
  is_archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.goal_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  goal_id uuid not null references public.goals(id) on delete cascade,
  value numeric not null,
  note text,
  recorded_at timestamptz not null default now()
);

create table public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  category text not null default 'Personal Growth',
  color text not null default '#8877BC',
  frequency text not null default 'daily' check (frequency in ('daily', 'weekdays', 'custom')),
  target_count smallint not null default 1 check (target_count > 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.habit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  habit_id uuid not null references public.habits(id) on delete cascade,
  occurred_on date not null,
  value smallint not null default 1 check (value >= 0),
  created_at timestamptz not null default now(),
  unique (habit_id, occurred_on)
);

create table public.focus_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  task_name text,
  planned_minutes smallint not null check (planned_minutes > 0),
  actual_minutes smallint not null check (actual_minutes >= 0),
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create table public.journals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  entry_date date not null,
  mood text,
  went_well text,
  difficult text,
  grateful text,
  tomorrow text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, entry_date)
);

create table public.streaks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  entity_type text not null check (entity_type in ('overall', 'habit', 'goal', 'routine')),
  entity_id uuid,
  current_count integer not null default 0 check (current_count >= 0),
  longest_count integer not null default 0 check (longest_count >= 0),
  last_completed_on date,
  unique nulls not distinct (user_id, entity_type, entity_id)
);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  title text not null,
  description text not null,
  icon text not null default '✨',
  criteria jsonb not null default '{}'::jsonb
);

create table public.user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  earned_at timestamptz not null default now(),
  unique (user_id, achievement_id)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  routine_id uuid references public.routines(id) on delete cascade,
  title text not null,
  body text not null,
  scheduled_for timestamptz,
  delivered_at timestamptz,
  read_at timestamptz,
  action text,
  created_at timestamptz not null default now()
);

create table public.weekly_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  week_start date not null,
  daily_scores jsonb not null default '[]'::jsonb,
  report jsonb not null default '{}'::jsonb,
  generated_at timestamptz not null default now(),
  unique (user_id, week_start)
);

create index routines_user_start_idx on public.routines (user_id, start_time);
create index routine_logs_user_date_idx on public.routine_logs (user_id, occurred_on desc);
create index habit_logs_user_date_idx on public.habit_logs (user_id, occurred_on desc);
create index goal_progress_goal_date_idx on public.goal_progress (goal_id, recorded_at desc);
create index focus_sessions_user_started_idx on public.focus_sessions (user_id, started_at desc);

-- Create the companion profile whenever a new auth account is created.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), ''));
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Keep updated_at dependable without trusting the browser.
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create trigger profiles_updated before update on public.profiles for each row execute procedure public.set_updated_at();
create trigger routines_updated before update on public.routines for each row execute procedure public.set_updated_at();
create trigger goals_updated before update on public.goals for each row execute procedure public.set_updated_at();
create trigger habits_updated before update on public.habits for each row execute procedure public.set_updated_at();
create trigger journals_updated before update on public.journals for each row execute procedure public.set_updated_at();

-- Row-level security: each account can only access its own records.
alter table public.profiles enable row level security;
alter table public.routines enable row level security;
alter table public.routine_logs enable row level security;
alter table public.goals enable row level security;
alter table public.goal_progress enable row level security;
alter table public.habits enable row level security;
alter table public.habit_logs enable row level security;
alter table public.focus_sessions enable row level security;
alter table public.journals enable row level security;
alter table public.streaks enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.notifications enable row level security;
alter table public.weekly_reports enable row level security;

create policy "Users manage own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "Users manage own routines" on public.routines for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own routine logs" on public.routine_logs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own goals" on public.goals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own goal progress" on public.goal_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own habits" on public.habits for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own habit logs" on public.habit_logs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own focus sessions" on public.focus_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own journals" on public.journals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own streaks" on public.streaks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Anyone can read achievement definitions" on public.achievements for select using (true);
create policy "Users manage own earned achievements" on public.user_achievements for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own notifications" on public.notifications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own weekly reports" on public.weekly_reports for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
