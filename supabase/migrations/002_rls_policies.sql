-- =============================================================================
-- RLS POLICIES
-- =============================================================================

-- Helper: check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean AS $$
  SELECT COALESCE(
    (SELECT is_admin FROM public.profiles WHERE id = auth.uid()),
    false
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Helper: set updated_at
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger: auto-create profile + leaves on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.email
  );
  INSERT INTO public.leaves (user_id, total_leaves)
  VALUES (NEW.id, 0);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: prevent users from changing their own is_admin
CREATE OR REPLACE FUNCTION public.prevent_admin_self_update()
RETURNS trigger AS $$
BEGIN
  IF OLD.is_admin IS DISTINCT FROM NEW.is_admin AND auth.uid() = NEW.id THEN
    RAISE EXCEPTION 'Cannot change is_admin via app';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Attach triggers
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TRIGGER profiles_set_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER profiles_prevent_admin_change
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.prevent_admin_self_update();

CREATE TRIGGER leaves_set_updated_at
  BEFORE UPDATE ON public.leaves
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER weekly_leaves_set_updated_at
  BEFORE UPDATE ON public.weekly_leaves
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER challenge_definitions_set_updated_at
  BEFORE UPDATE ON public.challenge_definitions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER custom_goals_set_updated_at
  BEFORE UPDATE ON public.custom_goals
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER events_set_updated_at
  BEFORE UPDATE ON public.events
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER user_preferences_set_updated_at
  BEFORE UPDATE ON public.user_preferences
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leaves ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weekly_leaves ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.challenge_definitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.today_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mood_diary ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.login_bonus_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coffee_redemptions ENABLE ROW LEVEL SECURITY;

-- profiles: users read/update own; admins read all. No insert (trigger only).
CREATE POLICY "profiles_select_own" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "profiles_select_admin" ON public.profiles
  FOR SELECT USING (public.is_admin());

CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- leaves: user own row
CREATE POLICY "leaves_select_own" ON public.leaves
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "leaves_update_own" ON public.leaves
  FOR UPDATE USING (auth.uid() = user_id);

-- weekly_leaves
CREATE POLICY "weekly_leaves_select_own" ON public.weekly_leaves
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "weekly_leaves_insert_own" ON public.weekly_leaves
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "weekly_leaves_update_own" ON public.weekly_leaves
  FOR UPDATE USING (auth.uid() = user_id);

-- challenge_definitions: all read; admins write
CREATE POLICY "challenge_definitions_select_all" ON public.challenge_definitions
  FOR SELECT USING (true);
CREATE POLICY "challenge_definitions_insert_admin" ON public.challenge_definitions
  FOR INSERT WITH CHECK (public.is_admin());
CREATE POLICY "challenge_definitions_update_admin" ON public.challenge_definitions
  FOR UPDATE USING (public.is_admin());
CREATE POLICY "challenge_definitions_delete_admin" ON public.challenge_definitions
  FOR DELETE USING (public.is_admin());

-- today_challenges
CREATE POLICY "today_challenges_select_own" ON public.today_challenges
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "today_challenges_insert_own" ON public.today_challenges
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "today_challenges_update_own" ON public.today_challenges
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "today_challenges_delete_own" ON public.today_challenges
  FOR DELETE USING (auth.uid() = user_id);

-- custom_goals
CREATE POLICY "custom_goals_select_own" ON public.custom_goals
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "custom_goals_insert_own" ON public.custom_goals
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "custom_goals_update_own" ON public.custom_goals
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "custom_goals_delete_own" ON public.custom_goals
  FOR DELETE USING (auth.uid() = user_id);

-- mood_diary
CREATE POLICY "mood_diary_select_own" ON public.mood_diary
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "mood_diary_insert_own" ON public.mood_diary
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "mood_diary_update_own" ON public.mood_diary
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "mood_diary_delete_own" ON public.mood_diary
  FOR DELETE USING (auth.uid() = user_id);

-- events: all read; admins write
CREATE POLICY "events_select_all" ON public.events
  FOR SELECT USING (true);
CREATE POLICY "events_insert_admin" ON public.events
  FOR INSERT WITH CHECK (public.is_admin());
CREATE POLICY "events_update_admin" ON public.events
  FOR UPDATE USING (public.is_admin());
CREATE POLICY "events_delete_admin" ON public.events
  FOR DELETE USING (public.is_admin());

-- event_registrations: users insert; admins read/delete
CREATE POLICY "event_registrations_select_own" ON public.event_registrations
  FOR SELECT USING (auth.uid() = user_id OR user_id IS NULL);
CREATE POLICY "event_registrations_select_admin" ON public.event_registrations
  FOR SELECT USING (public.is_admin());
CREATE POLICY "event_registrations_insert_own" ON public.event_registrations
  FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
CREATE POLICY "event_registrations_delete_admin" ON public.event_registrations
  FOR DELETE USING (public.is_admin());

-- user_preferences
CREATE POLICY "user_preferences_select_own" ON public.user_preferences
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "user_preferences_insert_own" ON public.user_preferences
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "user_preferences_update_own" ON public.user_preferences
  FOR UPDATE USING (auth.uid() = user_id);

-- login_bonus_log
CREATE POLICY "login_bonus_log_select_own" ON public.login_bonus_log
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "login_bonus_log_insert_own" ON public.login_bonus_log
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- coffee_redemptions
CREATE POLICY "coffee_redemptions_select_own" ON public.coffee_redemptions
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "coffee_redemptions_insert_own" ON public.coffee_redemptions
  FOR INSERT WITH CHECK (auth.uid() = user_id);
