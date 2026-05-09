# Supabase Backend Setup

## 1. Run Database Migrations

In your Supabase project dashboard (**Project ID: znyfvmxooehbnelggfmc**):

1. Go to **SQL Editor**
2. Run these files **in order**:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`
   - `supabase/migrations/003_seed_data.sql`

Or copy-paste the contents of each file and execute.

## 2. Configure Environment

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Get your **anon key** from Supabase:
   - Dashboard → Project Settings → API
   - Copy the `anon` `public` key

3. Paste it into `.env`:
   ```
   VITE_SUPABASE_URL=https://znyfvmxooehbnelggfmc.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

## 3. Grant Admin Access

Admin access is **only** granted manually in the database:

1. Go to Supabase **SQL Editor**
2. Run (replace `USER_EMAIL` with the actual email):
   ```sql
   UPDATE public.profiles
   SET is_admin = true
   WHERE email = 'user@example.com';
   ```

Users cannot promote themselves to admin from the app.

## 4. Start the App

```bash
npm run dev
```

Sign up or sign in to use the app. All data is stored in Supabase.
