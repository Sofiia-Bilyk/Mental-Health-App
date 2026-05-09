# Shiawase — Employee Wellness App

Internal wellness platform for NTT East. Tracks mood, wellbeing activities, and company events through a leaf-based point system.

Built with Vite + React + React Router. Backed by Supabase (Auth + Postgres + RLS).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

For backend setup (Supabase migrations, env vars, admin access), see [`docs/SUPABASE_SETUP.md`](docs/SUPABASE_SETUP.md).

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Project Structure

```
.
├── index.html              # Vite entry HTML
├── vite.config.js
├── eslint.config.js
├── package.json
├── .env                    # Supabase URL + anon key (gitignored)
├── public/                 # Static assets served as-is
├── src/
│   ├── main.jsx            # Vite entry point
│   ├── App.jsx             # Root: router, providers
│   ├── index.css           # Global styles
│   ├── assets/
│   ├── lib/                # Supabase client, etc.
│   ├── i18n/               # Translations
│   ├── data/               # Static data (EXERCISES, EVENTS, ...)
│   ├── context/            # AppContext, ToastContext
│   ├── hooks/              # useLeaves, useOverlay, useBackground
│   ├── utils/              # Date helpers, emotion-wheel renderer
│   ├── components/
│   │   ├── Layout/         # App shell + bottom nav
│   │   ├── Overlays/       # Modal / sheet overlays
│   │   └── InitEffects.jsx # Daily challenge, login bonus
│   └── pages/              # Home, Track, Goals, Activities, Profile
├── supabase/
│   └── migrations/         # SQL migrations (run in Supabase SQL editor)
└── docs/
    ├── BACKEND_PLANNING.md # Backend architecture & design
    └── SUPABASE_SETUP.md   # Step-by-step backend setup
```

## Key Features

- Leaf point system (earning, spending, plantation growth)
- Coffee redemption (100 leaves)
- Daily challenge with login bonus (+5 leaves)
- Mood diary & emotion wheel
- Goals (including today's challenge)
- Track (stats, wheel, add data form)
- Weekly leaderboard
- Background theme (time + season)
- Profile, notifications, privacy, mental health support

## Data Persistence

User data — leaves, weekly stats, diary, profile, goals, preferences — is stored in Supabase, scoped per user via Row Level Security. See `docs/SUPABASE_SETUP.md`.
