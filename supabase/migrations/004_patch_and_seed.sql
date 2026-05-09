-- ═══════════════════════════════════════════════════════════════
-- PATCH: Add missing columns, tables, views, and seed data
-- Run this in Supabase Dashboard > SQL Editor
-- Safe to run multiple times (uses IF NOT EXISTS / ON CONFLICT)
-- ═══════════════════════════════════════════════════════════════

-- ─── 1. Add missing columns to existing tables ──────────────────

-- profiles: add is_admin and avatar_url if missing
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_admin   boolean NOT NULL DEFAULT false;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS avatar_url text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS nickname   text    NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dept       text    NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS email      text    NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS role       text    NOT NULL DEFAULT '';

-- challenge_definitions: add description column if it doesn't exist
-- (older migrations used 'desc' as a quoted identifier)
ALTER TABLE public.challenge_definitions ADD COLUMN IF NOT EXISTS description text NOT NULL DEFAULT '';
ALTER TABLE public.challenge_definitions ADD COLUMN IF NOT EXISTS is_custom   boolean NOT NULL DEFAULT false;

-- Copy any data from 'desc' column to 'description' if 'desc' exists
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name   = 'challenge_definitions'
      AND column_name  = 'desc'
  ) THEN
    UPDATE public.challenge_definitions
    SET description = "desc"
    WHERE description = '' AND "desc" IS NOT NULL;
  END IF;
END $$;

-- events: ensure all required columns exist
ALTER TABLE public.events ADD COLUMN IF NOT EXISTS description text    NOT NULL DEFAULT '';
ALTER TABLE public.events ADD COLUMN IF NOT EXISTS event_date  text    NOT NULL DEFAULT '';
ALTER TABLE public.events ADD COLUMN IF NOT EXISTS is_custom   boolean NOT NULL DEFAULT false;

DO $$
BEGIN
  -- Copy from 'desc' to 'description' if old column exists
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'events' AND column_name = 'desc'
  ) THEN
    UPDATE public.events SET description = "desc" WHERE description = '' AND "desc" IS NOT NULL;
  END IF;
  -- Copy from 'date' to 'event_date' if old column exists
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'events' AND column_name = 'date'
  ) THEN
    UPDATE public.events SET event_date = "date" WHERE event_date = '' AND "date" IS NOT NULL;
  END IF;
END $$;

-- ─── 2. Create activity_logs table (new — supports Track page) ──

CREATE TABLE IF NOT EXISTS public.activity_logs (
  id               uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          uuid        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  activity_type    text        NOT NULL,
  duration_minutes integer     NOT NULL DEFAULT 0,
  notes            text        NOT NULL DEFAULT '',
  leaves_earned    integer     NOT NULL DEFAULT 5,
  logged_at        timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS activity_logs_user_logged ON public.activity_logs (user_id, logged_at DESC);

ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users manage own activity logs" ON public.activity_logs;
CREATE POLICY "Users manage own activity logs"
  ON public.activity_logs FOR ALL USING (auth.uid() = user_id);

-- ─── 3. Add leaderboard read policies for weekly_leaves ─────────

-- Allow all authenticated users to read weekly_leaves (for leaderboard)
DROP POLICY IF EXISTS "Anyone reads weekly leaves" ON public.weekly_leaves;
CREATE POLICY "Anyone reads weekly leaves"
  ON public.weekly_leaves FOR SELECT USING (true);

-- Allow all authenticated users to read leaves (for leaderboard)
DROP POLICY IF EXISTS "Anyone reads leaves for leaderboard" ON public.leaves;
CREATE POLICY "Anyone reads leaves for leaderboard"
  ON public.leaves FOR SELECT USING (true);

-- Allow users to insert their own leaves row (needed for new users)
DROP POLICY IF EXISTS "Users insert own leaves" ON public.leaves;
CREATE POLICY "Users insert own leaves"
  ON public.leaves FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Allow users to insert weekly_leaves
DROP POLICY IF EXISTS "Users insert own weekly leaves" ON public.weekly_leaves;
CREATE POLICY "Users insert own weekly leaves"
  ON public.weekly_leaves FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ─── 4. Leaderboard view ────────────────────────────────────────

CREATE OR REPLACE VIEW public.leaderboard_weekly AS
SELECT
  p.id AS user_id,
  CASE
    WHEN COALESCE((up.privacy_prefs->>'anon')::boolean, false)
    THEN 'Anonymous'
    ELSE COALESCE(NULLIF(TRIM(p.nickname), ''), p.name, 'User')
  END AS display_name,
  p.dept,
  COALESCE(wl.leaves, 0) AS weekly_leaves
FROM public.profiles p
LEFT JOIN public.weekly_leaves wl
  ON wl.user_id = p.id
  AND wl.week = TO_CHAR(NOW(), 'IYYY"-W"IW')
LEFT JOIN public.user_preferences up
  ON up.user_id = p.id
ORDER BY weekly_leaves DESC;

GRANT SELECT ON public.leaderboard_weekly TO authenticated;

-- ─── 5. Fix auto-profile trigger (with ON CONFLICT safety) ──────

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.email, '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ─── 6. Seed challenges ─────────────────────────────────────────

INSERT INTO public.challenge_definitions (id, emoji, title, description, leaves, is_custom) VALUES
  ('water',      '💧', 'Drink 8 Glasses Today',       'Stay hydrated throughout the day. Log each glass!',              10, false),
  ('jog',        '🏃', 'Morning Jog (20 mins)',        'Start your day with a 20-minute jog or brisk walk outside.',     20, false),
  ('meditation', '🧘', 'Mindful 10-min Meditation',   'Find a quiet space. Focus on your breath for 10 minutes.',       20, false),
  ('veggies',    '🥦', 'Add Veggies to Every Meal',   'Include at least one vegetable in all three meals today.',        30, false),
  ('mountain',   '🗻', 'Take the Stairs (10 Floors)', 'Skip the elevator today. Climb 10 floors of stairs!',            25, false)
ON CONFLICT (id) DO NOTHING;

-- ─── 7. Seed events ─────────────────────────────────────────────

INSERT INTO public.events (id, badge, title, description, event_date, location, joined, is_custom) VALUES
  ('yoga',
   'CLASS',
   'Mindful Morning Yoga',
   'Join our certified yoga instructor for a 60-minute morning session to start your day with calm energy.',
   'June 12, 2024 · 8:00 AM',
   '3F Wellness Room',
   25,
   false),
  ('ergonomics',
   'SEMINAR',
   'Ergonomics & Posture Workshop',
   'Learn how to set up your workspace to prevent back and neck pain. Take-home checklist included.',
   'June 24, 2024 · 2:00 PM',
   'Conference Room B',
   42,
   false),
  ('steps',
   'CHALLENGE',
   'Inter-Dept Steps Challenge',
   'Compete as a team to rack up the most steps in July. Prizes for top 3 departments!',
   'July 1 – July 31, 2024',
   'Office Wide',
   156,
   false)
ON CONFLICT (id) DO NOTHING;
