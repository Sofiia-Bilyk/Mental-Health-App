-- ═══════════════════════════════════════════════════════════════
-- NTT Wellness App (Shiawase) – Full Database Schema
-- Run this in Supabase Dashboard > SQL Editor
-- ═══════════════════════════════════════════════════════════════

-- ════════════════════════════════════════════
-- PROFILES
-- ════════════════════════════════════════════
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null default '',
  nickname    text not null default '',
  dept        text not null default '',
  email       text not null default '',
  role        text not null default '',
  is_admin    boolean not null default false,
  avatar_url  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view their own profile" on public.profiles;
drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can view their own profile"   on public.profiles for select using (auth.uid() = id);
create policy "Users can update their own profile" on public.profiles for update using (auth.uid() = id);

-- Auto-create profile on sign-up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    coalesce(new.email, '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ════════════════════════════════════════════
-- LEAVES
-- ════════════════════════════════════════════
create table if not exists public.leaves (
  user_id      uuid primary key references public.profiles(id) on delete cascade,
  total_leaves integer not null default 0,
  updated_at   timestamptz not null default now()
);

alter table public.leaves enable row level security;

drop policy if exists "Users manage own leaves" on public.leaves;
drop policy if exists "Anyone reads leaves for leaderboard" on public.leaves;
create policy "Users manage own leaves"             on public.leaves for all    using (auth.uid() = user_id);
create policy "Anyone reads leaves for leaderboard" on public.leaves for select using (true);

-- ════════════════════════════════════════════
-- WEEKLY LEAVES
-- ════════════════════════════════════════════
create table if not exists public.weekly_leaves (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  week       text not null,   -- ISO week "2025-W14"
  leaves     integer not null default 0,
  updated_at timestamptz not null default now(),
  unique(user_id, week)
);

alter table public.weekly_leaves enable row level security;

drop policy if exists "Users manage own weekly leaves" on public.weekly_leaves;
drop policy if exists "Anyone reads weekly leaves" on public.weekly_leaves;
create policy "Users manage own weekly leaves" on public.weekly_leaves for all    using (auth.uid() = user_id);
create policy "Anyone reads weekly leaves"     on public.weekly_leaves for select using (true);

-- ════════════════════════════════════════════
-- CHALLENGE DEFINITIONS
-- ════════════════════════════════════════════
create table if not exists public.challenge_definitions (
  id          text primary key,
  emoji       text not null default '🌿',
  title       text not null,
  description text not null default '',
  leaves      integer not null default 10,
  is_custom   boolean not null default false,
  created_at  timestamptz not null default now()
);

alter table public.challenge_definitions enable row level security;

drop policy if exists "Anyone reads challenge definitions" on public.challenge_definitions;
drop policy if exists "Admins manage challenge definitions" on public.challenge_definitions;
create policy "Anyone reads challenge definitions" on public.challenge_definitions for select using (true);
create policy "Admins manage challenge definitions" on public.challenge_definitions for all
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- ════════════════════════════════════════════
-- TODAY CHALLENGES
-- ════════════════════════════════════════════
create table if not exists public.today_challenges (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles(id) on delete cascade,
  challenge_id text not null references public.challenge_definitions(id),
  date         date not null default current_date,
  done         boolean not null default false,
  unique(user_id, date)
);

alter table public.today_challenges enable row level security;

drop policy if exists "Users manage own daily challenges" on public.today_challenges;
create policy "Users manage own daily challenges" on public.today_challenges for all using (auth.uid() = user_id);

-- ════════════════════════════════════════════
-- CUSTOM GOALS
-- ════════════════════════════════════════════
create table if not exists public.custom_goals (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  name       text not null,
  category   text not null default 'Other',
  target     text not null default '',
  deadline   date,
  progress   integer not null default 0,
  current    text not null default 'Just started',
  created_at timestamptz not null default now()
);

alter table public.custom_goals enable row level security;

drop policy if exists "Users manage own goals" on public.custom_goals;
create policy "Users manage own goals" on public.custom_goals for all using (auth.uid() = user_id);

-- ════════════════════════════════════════════
-- MOOD DIARY
-- ════════════════════════════════════════════
create table if not exists public.mood_diary (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  ts         bigint not null,        -- Unix ms timestamp for sorting
  date       text not null default '',
  mood_emoji text not null default '',
  mood_label text not null default '',
  note       text not null default '',
  wheel      jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists mood_diary_user_ts on public.mood_diary (user_id, ts desc);

alter table public.mood_diary enable row level security;

drop policy if exists "Users manage own diary" on public.mood_diary;
create policy "Users manage own diary" on public.mood_diary for all using (auth.uid() = user_id);

-- ════════════════════════════════════════════
-- ACTIVITY LOGS
-- ════════════════════════════════════════════
create table if not exists public.activity_logs (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references public.profiles(id) on delete cascade,
  activity_type    text not null,
  duration_minutes integer not null default 0,
  notes            text not null default '',
  leaves_earned    integer not null default 5,
  logged_at        timestamptz not null default now()
);

create index if not exists activity_logs_user_logged on public.activity_logs (user_id, logged_at desc);

alter table public.activity_logs enable row level security;

drop policy if exists "Users manage own activity logs" on public.activity_logs;
create policy "Users manage own activity logs" on public.activity_logs for all using (auth.uid() = user_id);

-- ════════════════════════════════════════════
-- USER PREFERENCES
-- ════════════════════════════════════════════
create table if not exists public.user_preferences (
  user_id       uuid primary key references public.profiles(id) on delete cascade,
  bg_prefs      jsonb not null default '{"time":"auto","season":"auto"}',
  notif_prefs   jsonb not null default '{"enabled":true,"morning":true,"lunch":false,"evening":true,"funFacts":true,"challenge":true}',
  privacy_prefs jsonb not null default '{"anon":false,"teamData":true,"diaryPrivate":true,"shareCompany":false}'
);

alter table public.user_preferences enable row level security;

drop policy if exists "Users manage own preferences" on public.user_preferences;
create policy "Users manage own preferences" on public.user_preferences for all using (auth.uid() = user_id);

-- ════════════════════════════════════════════
-- LOGIN BONUS LOG
-- ════════════════════════════════════════════
create table if not exists public.login_bonus_log (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.profiles(id) on delete cascade,
  date           date not null default current_date,
  leaves_awarded integer not null default 5,
  unique(user_id, date)
);

alter table public.login_bonus_log enable row level security;

drop policy if exists "Users manage own login bonus" on public.login_bonus_log;
create policy "Users manage own login bonus" on public.login_bonus_log for all using (auth.uid() = user_id);

-- ════════════════════════════════════════════
-- COFFEE REDEMPTIONS
-- ════════════════════════════════════════════
create table if not exists public.coffee_redemptions (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles(id) on delete cascade,
  leaves_spent integer not null default 100,
  created_at   timestamptz not null default now()
);

alter table public.coffee_redemptions enable row level security;

drop policy if exists "Users manage own coffee redemptions" on public.coffee_redemptions;
create policy "Users manage own coffee redemptions" on public.coffee_redemptions for all using (auth.uid() = user_id);

-- ════════════════════════════════════════════
-- EVENTS
-- ════════════════════════════════════════════
create table if not exists public.events (
  id          text primary key,
  badge       text not null default 'EVENT',
  title       text not null,
  description text not null default '',
  event_date  text not null default '',
  location    text not null default '',
  joined      integer not null default 0,
  is_custom   boolean not null default false,
  created_at  timestamptz not null default now()
);

alter table public.events enable row level security;

drop policy if exists "Anyone reads events" on public.events;
drop policy if exists "Admins manage events" on public.events;
create policy "Anyone reads events"  on public.events for select using (true);
create policy "Admins manage events" on public.events for all
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- ════════════════════════════════════════════
-- EVENT REGISTRATIONS
-- ════════════════════════════════════════════
create table if not exists public.event_registrations (
  id         uuid primary key default gen_random_uuid(),
  event_id   text not null references public.events(id) on delete cascade,
  user_id    uuid references public.profiles(id) on delete set null,
  name       text not null,
  email      text not null,
  dept       text not null default '',
  attendance text not null default 'In Person',
  created_at timestamptz not null default now()
);

create index if not exists event_registrations_event on public.event_registrations (event_id);

alter table public.event_registrations enable row level security;

drop policy if exists "Users register for events" on public.event_registrations;
drop policy if exists "Users view own registrations" on public.event_registrations;
drop policy if exists "Admins manage all registrations" on public.event_registrations;
create policy "Users register for events"      on public.event_registrations for insert with check (auth.uid() = user_id);
create policy "Users view own registrations"   on public.event_registrations for select using (auth.uid() = user_id);
create policy "Admins manage all registrations" on public.event_registrations for all
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- ════════════════════════════════════════════
-- LEADERBOARD VIEW
-- ════════════════════════════════════════════
create or replace view public.leaderboard_weekly as
select
  p.id   as user_id,
  case
    when coalesce((up.privacy_prefs->>'anon')::boolean, false)
    then 'Anonymous'
    else coalesce(nullif(trim(p.nickname), ''), p.name, 'User')
  end    as display_name,
  p.dept,
  coalesce(wl.leaves, 0) as weekly_leaves
from public.profiles p
left join public.weekly_leaves wl
  on wl.user_id = p.id
  and wl.week = to_char(now(), 'IYYY"-W"IW')
left join public.user_preferences up
  on up.user_id = p.id
order by weekly_leaves desc;

grant select on public.leaderboard_weekly to authenticated;

-- ════════════════════════════════════════════
-- SEED DATA — challenges & events
-- ════════════════════════════════════════════
insert into public.challenge_definitions (id, emoji, title, description, leaves) values
  ('water',      '💧', 'Drink 8 Glasses Today',       'Stay hydrated throughout the day. Log each glass!',                   10),
  ('jog',        '🏃', 'Morning Jog (20 mins)',        'Start your day with a 20-minute jog or brisk walk outside.',          20),
  ('meditation', '🧘', 'Mindful 10-min Meditation',   'Find a quiet space. Focus on your breath for 10 minutes.',            20),
  ('veggies',    '🥦', 'Add Veggies to Every Meal',   'Include at least one vegetable in all three meals today.',             30),
  ('mountain',   '🗻', 'Take the Stairs (10 Floors)', 'Skip the elevator today. Climb 10 floors of stairs to the top!',      25)
on conflict (id) do nothing;

insert into public.events (id, badge, title, description, event_date, location, joined) values
  ('yoga',       'CLASS',     'Mindful Morning Yoga',          'Join our certified yoga instructor for a 60-minute morning session to start the day with calm energy.', 'June 12, 2024 · 8:00 AM',   '3F Wellness Room',   25),
  ('ergonomics', 'SEMINAR',   'Ergonomics & Posture Workshop', 'Learn how to set up your workspace to prevent back and neck pain. Take-home checklist included.',      'June 24, 2024 · 2:00 PM',   'Conference Room B',  42),
  ('steps',      'CHALLENGE', 'Inter-Dept Steps Challenge',    'Compete as a team to rack up the most steps in July. Prizes for top 3 departments!',                  'July 1 – July 31, 2024',    'Office Wide',       156)
on conflict (id) do nothing;
