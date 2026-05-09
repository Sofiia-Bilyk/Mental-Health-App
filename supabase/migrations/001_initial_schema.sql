-- NTT Wellness App (Shiawase) - Initial Schema
-- Project ID: znyfvmxooehbnelggfmc
-- Run this in Supabase Dashboard > SQL Editor

-- ============================================================
-- 1. PROFILES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  nickname text DEFAULT '',
  dept text DEFAULT '',
  email text DEFAULT '',
  role text DEFAULT '',
  is_admin boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ============================================================
-- 2. LEAVES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.leaves (
  user_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  total_leaves integer NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

-- ============================================================
-- 3. WEEKLY_LEAVES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.weekly_leaves (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  week text NOT NULL,
  leaves integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, week)
);

CREATE INDEX IF NOT EXISTS idx_weekly_leaves_user_week ON public.weekly_leaves(user_id, week);

-- ============================================================
-- 4. CHALLENGE_DEFINITIONS (admin-managed + defaults)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.challenge_definitions (
  id text PRIMARY KEY,
  emoji text DEFAULT '🌿',
  title text NOT NULL,
  description text DEFAULT '',
  leaves integer NOT NULL DEFAULT 10,
  is_custom boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ============================================================
-- 5. TODAY_CHALLENGES (user's chosen challenge per day)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.today_challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  challenge_id text NOT NULL REFERENCES public.challenge_definitions(id),
  date date NOT NULL,
  done boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);

CREATE INDEX IF NOT EXISTS idx_today_challenges_user_date ON public.today_challenges(user_id, date);

-- ============================================================
-- 6. CUSTOM_GOALS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.custom_goals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  category text NOT NULL DEFAULT 'Other',
  target text DEFAULT '',
  deadline date,
  progress integer DEFAULT 0,
  current text DEFAULT 'Just started',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_custom_goals_user ON public.custom_goals(user_id);

-- ============================================================
-- 7. MOOD_DIARY
-- ============================================================
CREATE TABLE IF NOT EXISTS public.mood_diary (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  ts bigint NOT NULL,
  date text DEFAULT '',
  mood_emoji text DEFAULT '',
  mood_label text DEFAULT '',
  note text DEFAULT '',
  wheel jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_mood_diary_user_ts ON public.mood_diary(user_id, ts DESC);

-- ============================================================
-- 8. EVENTS (admin-managed + defaults)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.events (
  id text PRIMARY KEY,
  badge text DEFAULT 'EVENT',
  title text NOT NULL,
  description text DEFAULT '',
  event_date text DEFAULT '',
  location text DEFAULT '',
  joined integer DEFAULT 0,
  is_custom boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ============================================================
-- 9. EVENT_REGISTRATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.event_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id text NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  name text NOT NULL,
  email text NOT NULL,
  dept text DEFAULT '',
  attendance text DEFAULT 'In Person',
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_event_registrations_event ON public.event_registrations(event_id);

-- ============================================================
-- 10. USER_PREFERENCES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.user_preferences (
  user_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  bg_prefs jsonb DEFAULT '{"time":"auto","season":"auto"}',
  notif_prefs jsonb DEFAULT '{"enabled":true,"morning":true,"lunch":false,"evening":true,"funFacts":true,"challenge":true}',
  privacy_prefs jsonb DEFAULT '{"anon":false,"teamData":true,"diaryPrivate":true,"shareCompany":false}',
  updated_at timestamptz DEFAULT now()
);

-- ============================================================
-- 11. LOGIN_BONUS_LOG
-- ============================================================
CREATE TABLE IF NOT EXISTS public.login_bonus_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  date date NOT NULL,
  leaves_awarded integer DEFAULT 5,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);

-- ============================================================
-- 12. COFFEE_REDEMPTIONS (optional audit)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.coffee_redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  leaves_spent integer DEFAULT 100,
  created_at timestamptz DEFAULT now()
);
