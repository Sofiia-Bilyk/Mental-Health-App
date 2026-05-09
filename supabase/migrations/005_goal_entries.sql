-- ═══════════════════════════════════════════════════════════════
-- Goal progress entries — tracks per-user numeric entries for each goal
-- Run in Supabase Dashboard > SQL Editor
-- Safe to run multiple times (IF NOT EXISTS)
-- ═══════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS public.goal_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  goal_key text NOT NULL,          -- e.g. 'steps', 'activity_min', 'veggie', 'hydration', 'meditation'
  value numeric NOT NULL DEFAULT 0,-- the amount added (steps, minutes, glasses, etc.)
  note text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_goal_entries_user ON public.goal_entries(user_id);
CREATE INDEX IF NOT EXISTS idx_goal_entries_key  ON public.goal_entries(user_id, goal_key);

ALTER TABLE public.goal_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "goal_entries_select_own" ON public.goal_entries
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "goal_entries_insert_own" ON public.goal_entries
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "goal_entries_delete_own" ON public.goal_entries
  FOR DELETE USING (auth.uid() = user_id);
