# NTT Wellness App (Shiawase) — Backend Planning Document

**Technology**: Supabase (PostgreSQL + Auth + Row Level Security)  
**Purpose**: Comprehensive backend design for authentication, user progress, admin features, and data persistence.

---

## 1. Executive Summary

This document defines the backend architecture for migrating the NTT Wellness App from localStorage to Supabase. Key requirements:

- **Authentication**: Supabase Auth for user sign-in/sign-up
- **User progress**: Leaves, weekly data, challenges, goals, mood diary, preferences
- **Admin access**: Strictly limited—only users with `is_admin` set **manually in the database** can access admin features
- **Admin capabilities**: Manage events, challenges, and view/delete event registrations

---

## 2. Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         NTT Wellness App (React)                        │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ @supabase/supabase-js
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                            SUPABASE                                       │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────────┐   │
│  │   Auth (built-in) │  │   PostgreSQL     │  │  Storage (optional)  │   │
│  │   - signUp        │  │   - Tables       │  │  - Avatars, assets   │   │
│  │   - signIn        │  │   - RLS Policies │  │                      │   │
│  │   - session       │  │   - Triggers     │  │                      │   │
│  └──────────────────┘  └──────────────────┘  └──────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Authentication

### 3.1 Auth Providers

| Provider | Enabled | Notes |
|----------|---------|-------|
| Email + Password | ✅ | Primary method |
| Magic Link | ✅ | Passwordless option |
| OAuth (Google, etc.) | Optional | For future SSO |

### 3.2 Auth Flow

1. **Sign Up**: User provides email + password → Supabase creates `auth.users` row → trigger creates `profiles` row
2. **Sign In**: User authenticates → Supabase returns JWT session → `profiles` (incl. `is_admin`) loaded in app
3. **Session**: Client stores session; `profiles` data hydrates AppContext

### 3.3 Admin Access Control (Critical)

**Rule**: `is_admin` is **never** editable by users through the app. Only database administrators or a secure backend function can set it.

- **How to grant admin**: Manually update `profiles.is_admin = true` in Supabase Dashboard SQL editor, or via a one-off script with service role key
- **How to revoke admin**: Set `profiles.is_admin = false` in DB
- **Frontend change**: Remove the `isAdmin` checkbox from `EditProfileOverlay` — users must not be able to self-promote

---

## 4. Database Schema

### 4.1 Entity Relationship Diagram (Conceptual)

```
auth.users (Supabase built-in)
    │
    ▼
profiles ─────────────────┬───────────────────────────────────────
    │                      │
    ├── leaves             ├── weekly_leaves
    ├── today_challenges   ├── custom_goals
    ├── mood_diary         ├── activity_logs (future)
    ├── event_registrations│   exercise_completions (future)
    ├── user_preferences   │
    │                      ├── events (admin-managed)
    │                      ├── challenges (admin-managed)
    │                      └── challenge_definitions (admin-managed)
```

### 4.2 Table Definitions

#### 4.2.1 `profiles`

Extends Supabase `auth.users`. One row per user.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, FK → auth.users(id) | User ID |
| `name` | `text` | NOT NULL | Full name |
| `nickname` | `text` | | Display name (optional) |
| `dept` | `text` | | Department |
| `email` | `text` | | Email (synced from auth.users) |
| `role` | `text` | | Job title |
| `is_admin` | `boolean` | DEFAULT false | Admin access — **set only via DB** |
| `created_at` | `timestamptz` | DEFAULT now() | |
| `updated_at` | `timestamptz` | DEFAULT now() | |

**Triggers**: `updated_at` on update.

**RLS**: Users read/update own row. Admins can read all (for admin panel). Users cannot update `is_admin`.

---

#### 4.2.2 `leaves`

One row per user for total leaves balance.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `user_id` | `uuid` | PK, FK → profiles(id) ON DELETE CASCADE | |
| `total_leaves` | `integer` | NOT NULL DEFAULT 0 | Total leaf balance |
| `updated_at` | `timestamptz` | DEFAULT now() | |

**RLS**: User read/update own row.

---

#### 4.2.3 `weekly_leaves`

Weekly leaf totals per user (for leaderboard and weekly stats).

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT gen_random_uuid() | |
| `user_id` | `uuid` | NOT NULL, FK → profiles(id) ON DELETE CASCADE | |
| `week` | `text` | NOT NULL | ISO week, e.g. `2024-W24` |
| `leaves` | `integer` | NOT NULL DEFAULT 0 | Leaves earned that week |
| `created_at` | `timestamptz` | DEFAULT now() | |
| `updated_at` | `timestamptz` | DEFAULT now() | |

**Unique**: `(user_id, week)`.  
**RLS**: User read/insert/update own rows.

---

#### 4.2.4 `challenge_definitions`

Admin-managed daily challenges. Merged with default challenges in app.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `text` | PK | Slug, e.g. `water`, `custom-stretch` |
| `emoji` | `text` | | Emoji icon |
| `title` | `text` | NOT NULL | |
| `desc` | `text` | | |
| `leaves` | `integer` | NOT NULL DEFAULT 10 | Reward |
| `is_custom` | `boolean` | DEFAULT true | true = admin-created |
| `created_at` | `timestamptz` | DEFAULT now() | |
| `updated_at` | `timestamptz` | DEFAULT now() | |

**Default data**: Seed with `CHALLENGE_META` from `data/index.js` (water, jog, meditation, veggies, mountain).  
**RLS**: All users read. Only admins insert/update/delete.

---

#### 4.2.5 `today_challenges`

User's accepted challenge for a given day.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT gen_random_uuid() | |
| `user_id` | `uuid` | NOT NULL, FK → profiles(id) ON DELETE CASCADE | |
| `challenge_id` | `text` | NOT NULL, FK → challenge_definitions(id) | |
| `date` | `date` | NOT NULL | Date accepted |
| `done` | `boolean` | DEFAULT false | Completed |
| `created_at` | `timestamptz` | DEFAULT now() | |

**Unique**: `(user_id, date)` — one challenge per user per day.  
**RLS**: User read/insert/update own rows.

---

#### 4.2.6 `custom_goals`

User-created wellness goals.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT gen_random_uuid() | |
| `user_id` | `uuid` | NOT NULL, FK → profiles(id) ON DELETE CASCADE | |
| `name` | `text` | NOT NULL | |
| `category` | `text` | NOT NULL | Movement, Nutrition, Mindfulness, Sleep, Social, Other |
| `target` | `text` | | Target description |
| `deadline` | `date` | | Optional deadline |
| `progress` | `integer` | DEFAULT 0 | 0–100 |
| `current` | `text` | | Status text, e.g. "Just started" |
| `created_at` | `timestamptz` | DEFAULT now() | |
| `updated_at` | `timestamptz` | DEFAULT now() | |

**RLS**: User CRUD own rows.

---

#### 4.2.7 `mood_diary`

Mood and emotion map entries.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT gen_random_uuid() | |
| `user_id` | `uuid` | NOT NULL, FK → profiles(id) ON DELETE CASCADE | |
| `ts` | `bigint` | NOT NULL | Unix timestamp |
| `date` | `text` | | Formatted date string |
| `mood_emoji` | `text` | | e.g. 😊 |
| `mood_label` | `text` | | e.g. "Good" |
| `note` | `text` | | |
| `wheel` | `jsonb` | | `{ joy: 5, calm: 7, ... }` for EM_EMOTIONS |
| `created_at` | `timestamptz` | DEFAULT now() | |

**RLS**: User CRUD own rows. Respect `profiles.diary_private` for future sharing logic.

---

#### 4.2.8 `events`

Admin-managed events. Merged with defaults in app.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `text` | PK | Slug, e.g. `yoga`, `ergonomics` |
| `badge` | `text` | | CLASS, SEMINAR, CHALLENGE, WORKSHOP, EVENT |
| `title` | `text` | NOT NULL | |
| `desc` | `text` | | |
| `date` | `text` | | Display date string |
| `location` | `text` | | |
| `joined` | `integer` | DEFAULT 0 | Initial count (redundant with count) |
| `is_custom` | `boolean` | DEFAULT true | true = admin-created |
| `created_at` | `timestamptz` | DEFAULT now() | |
| `updated_at` | `timestamptz` | DEFAULT now() | |

**Default data**: Seed with `EVENTS` from `data/index.js`.  
**RLS**: All users read. Only admins insert/update/delete.

---

#### 4.2.9 `event_registrations`

User registrations for events.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT gen_random_uuid() | |
| `event_id` | `text` | NOT NULL, FK → events(id) ON DELETE CASCADE | |
| `user_id` | `uuid` | FK → profiles(id) ON DELETE SET NULL | Optional; for anonymous reg |
| `name` | `text` | NOT NULL | |
| `email` | `text` | NOT NULL | |
| `dept` | `text` | | |
| `attendance` | `text` | | "In Person" or "Online (Zoom)" |
| `created_at` | `timestamptz` | DEFAULT now() | |

**RLS**: Users insert own (or registration without user_id for guests). Admins read/delete.  
**Index**: `(event_id)` for `getRegistrationsForEvent`.

---

#### 4.2.10 `user_preferences`

UI and app preferences per user.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `user_id` | `uuid` | PK, FK → profiles(id) ON DELETE CASCADE | |
| `bg_prefs` | `jsonb` | | `{ time, season }` |
| `notif_prefs` | `jsonb` | | `{ enabled, morning, lunch, evening, funFacts, challenge }` |
| `privacy_prefs` | `jsonb` | | `{ anon, teamData, diaryPrivate, shareCompany }` |
| `updated_at` | `timestamptz` | DEFAULT now() | |

**RLS**: User read/insert/update own row.

---

#### 4.2.11 `login_bonus_log`

Tracks daily login bonus to avoid double-awarding.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, DEFAULT gen_random_uuid() | |
| `user_id` | `uuid` | NOT NULL, FK → profiles(id) ON DELETE CASCADE | |
| `date` | `date` | NOT NULL | Date of login |
| `leaves_awarded` | `integer` | DEFAULT 5 | |
| `created_at` | `timestamptz` | DEFAULT now() | |

**Unique**: `(user_id, date)`.  
**RLS**: User insert/read own rows.

---

#### 4.2.12 `coffee_redemptions` (Optional)

For audit trail of leaf redemptions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | |
| `user_id` | `uuid` | NOT NULL, FK → profiles(id) | |
| `leaves_spent` | `integer` | DEFAULT 100 | |
| `created_at` | `timestamptz` | DEFAULT now() | |

**RLS**: User insert/read own rows.

---

### 4.3 Future / Optional Tables

| Table | Purpose |
|-------|---------|
| `activity_logs` | Track page "Add New Data" — activity type, duration, mood, stress |
| `exercise_completions` | Log when user completes an exercise (id, user_id, completed_at) |
| `leaderboard_cache` | Precomputed weekly rankings (optional) |

---

## 5. Row Level Security (RLS) Policies

### 5.1 Helper Functions

```sql
-- Check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean AS $$
  SELECT COALESCE(
    (SELECT is_admin FROM profiles WHERE id = auth.uid()),
    false
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;
```

### 5.2 Policy Summary

| Table | SELECT | INSERT | UPDATE | DELETE |
|-------|--------|--------|--------|--------|
| profiles | own row; admins all | trigger only | own row (excluding is_admin) | — |
| leaves | own | on signup | own | — |
| weekly_leaves | own | own | own | — |
| challenge_definitions | all | admin | admin | admin |
| today_challenges | own | own | own | own |
| custom_goals | own | own | own | own |
| mood_diary | own | own | own | own |
| events | all | admin | admin | admin |
| event_registrations | own + admin all | own | — | admin |
| user_preferences | own | own | own | — |
| login_bonus_log | own | own | — | — |
| coffee_redemptions | own | own | — | — |

---

## 6. Database Triggers

### 6.1 Auto-create profile on signup

```sql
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

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### 6.2 Sync `profiles.updated_at`

```sql
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to tables with updated_at
```

### 6.3 Prevent `is_admin` self-update

```sql
CREATE OR REPLACE FUNCTION public.prevent_admin_self_update()
RETURNS trigger AS $$
BEGIN
  IF OLD.is_admin IS DISTINCT FROM NEW.is_admin AND auth.uid() = NEW.id THEN
    RAISE EXCEPTION 'Cannot change is_admin via app';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER profiles_prevent_admin_change
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.prevent_admin_self_update();
```

---

## 7. Seed Data

### 7.1 Default Challenges (`challenge_definitions`)

Insert from `CHALLENGE_META` in `data/index.js`:

| id | emoji | title | desc | leaves | is_custom |
|----|-------|-------|------|--------|-----------|
| water | 💧 | Drink 8 Glasses of Water | ... | 10 | false |
| jog | 🏃 | Go for a 20-min Jog | ... | 20 | false |
| meditation | 🧘 | Join a Meditation Session | ... | 20 | false |
| veggies | 🥦 | Boost Your Veggie Score | ... | 30 | false |
| mountain | 🗻 | Climb 10 Flights of Stairs | ... | 25 | false |

### 7.2 Default Events (`events`)

Insert from `EVENTS` in `data/index.js`:

| id | badge | title | desc | date | location | joined | is_custom |
|----|-------|-------|-----|------|----------|--------|-----------|
| yoga | CLASS | Mindful Morning Yoga | ... | ... | ... | 25 | false |
| ergonomics | SEMINAR | Desk Ergonomics Workshop | ... | ... | ... | 42 | false |
| steps | CHALLENGE | Inter-Department Steps Challenge | ... | ... | ... | 156 | false |

---

## 8. Migration: localStorage → Supabase

### 8.1 Data Mapping

| localStorage Key | Supabase Table(s) |
|------------------|-------------------|
| `midori_leaves` | `leaves.total_leaves` |
| `midori_lastOpen` | `login_bonus_log` |
| `shiawase_weekly` | `weekly_leaves` |
| `shiawase_profile` | `profiles` (excl. is_admin from user edit) |
| `shiawase_todayChallenge` | `today_challenges` |
| `shiawase_customGoals` | `custom_goals` |
| `shiawase_bg` | `user_preferences.bg_prefs` |
| `shiawase_diary` | `mood_diary` |
| `shiawase_admin_events` | `events` (is_custom=true) |
| `shiawase_admin_challenges` | `challenge_definitions` (is_custom=true) |
| `shiawase_event_registrations` | `event_registrations` |
| `shiawase_notif` | `user_preferences.notif_prefs` |
| `shiawase_privacy` | `user_preferences.privacy_prefs` |

### 8.2 Migration Strategy

1. User signs up / signs in
2. On first load after auth: check if user has Supabase data; if empty and localStorage has data, run one-time migration
3. After migration: clear or stop using localStorage keys
4. Going forward: all reads/writes go to Supabase

---

## 9. API / Client Usage Patterns

### 9.1 Supabase Client Setup

```js
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
```

### 9.2 Key Operations

| Operation | Table | Method |
|-----------|-------|--------|
| Get profile | profiles | `supabase.from('profiles').select('*').eq('id', userId).single()` |
| Update profile (excl. is_admin) | profiles | `supabase.from('profiles').update({...}).eq('id', userId)` |
| Get/upsert leaves | leaves | `supabase.from('leaves').upsert({ user_id, total_leaves })` |
| Get/upsert weekly leaves | weekly_leaves | Upsert by (user_id, week) |
| Get today challenge | today_challenges | `eq('user_id', userId).eq('date', today)` |
| List custom goals | custom_goals | `eq('user_id', userId)` |
| List mood diary | mood_diary | `eq('user_id', userId).order('ts', { ascending: false })` |
| List events | events | `select('*')` (all read) |
| List challenges | challenge_definitions | `select('*')` |
| Register for event | event_registrations | `insert({ event_id, user_id, name, email, dept, attendance })` |
| Get user preferences | user_preferences | `eq('user_id', userId).single()` |
| Admin: create event | events | `insert(...)` (admin only) |
| Admin: delete registration | event_registrations | `delete().eq('id', regId)` (admin only) |

---

## 10. Implementation Phases

### Phase 1: Foundation
1. Create Supabase project
2. Run schema migrations (tables, RLS, triggers)
3. Seed default challenges and events
4. Integrate Supabase Auth in app (sign up, sign in, session)
5. Create profile + leaves on signup

### Phase 2: User Data
1. Fetch/update profiles (remove is_admin from EditProfileOverlay)
2. Migrate leaves + weekly_leaves
3. Migrate today_challenges
4. Migrate custom_goals
5. Migrate mood_diary
6. Migrate user_preferences (bg, notif, privacy)

### Phase 3: Admin & Events
1. Implement admin check via `profiles.is_admin`
2. Admin: CRUD events, challenges
3. Event registrations: insert on reg, admin view/delete
4. Protect admin route; hide admin link for non-admins

### Phase 4: Polish
1. Login bonus via `login_bonus_log`
2. Coffee redemption tracking (optional)
3. LocalStorage migration script for existing users
4. Remove localStorage usage where migrated

---

## 11. Security Checklist

- [ ] `is_admin` never writable by users; only via DB or service role
- [ ] Remove isAdmin checkbox from EditProfileOverlay
- [ ] RLS enabled on all tables
- [ ] Admin routes protected; redirect if !profile.is_admin
- [ ] Sensitive operations use service role only server-side (if any)
- [ ] Env vars for Supabase URL/key in `.env`, never committed

---

## 12. Environment Variables

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
# For server-side only (if needed):
# SUPABASE_SERVICE_ROLE_KEY=...
```

---

## 13. Reference: Current App Data Sources

| File | Data |
|------|------|
| `data/index.js` | EXERCISES, EVENTS, CHALLENGE_META, EM_EMOTIONS, LB_COLLEAGUES, FUN_FACTS |
| `AppContext.jsx` | leaves, weeklyData, profileData, todayChallenge, customGoals, bgPrefs |
| `AdminContext.jsx` | customEvents, customChallenges, registrations |
| `MoodOverlay.jsx`, `EmotionMapOverlay.jsx` | mood diary entries |
| `RegOverlay.jsx` | event registrations |
| `EditProfileOverlay.jsx` | profile (to be updated: remove is_admin edit) |
| `NotificationsOverlay.jsx` | notification prefs |
| `PrivacyOverlay.jsx` | privacy prefs |
| `BgSettingsOverlay.jsx` | background prefs |
| `InitEffects.jsx` | login bonus, today challenge restore |

---

*Document version: 1.0*  
*Last updated: March 2025*
