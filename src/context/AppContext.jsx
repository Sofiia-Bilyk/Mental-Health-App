import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { getISOWeek } from '../utils';
import { EM_EMOTIONS } from '../data';
import { useAuth } from './AuthContext';
import * as db from '../lib/supabaseService';

// ─── Initial state ─────────────────────────────────────────────
const initWheelValues = () => {
  const vals = {};
  EM_EMOTIONS.forEach((em) => (vals[em.key] = 5));
  return vals;
};

const defaultProfile = {
  name: '',
  nickname: '',
  dept: '',
  email: '',
  role: '',
  isAdmin: false,
};

const defaultBgPrefs = { time: 'auto', season: 'auto' };

const initialState = {
  leaves: 0,
  weeklyData: { week: '', leaves: 0 },
  pickedChallenge: null,
  pickedChallengeLeaves: 0,
  pickedMoodEmoji: null,
  currentEventId: null,
  currentEx: null,
  bgPrefs: defaultBgPrefs,
  currentWheelValues: initWheelValues(),
  profileData: defaultProfile,
  todayChallenge: null,
  openOverlays: {},
  customGoals: [],
  diary: [],
  activityLogs: [],
  notifPrefs: { enabled: true, morning: true, lunch: false, evening: true, funFacts: true, challenge: true },
  privacyPrefs: { anon: false, teamData: true, diaryPrivate: true, shareCompany: false },
  registeredEventIds: [],
  goalTotals: {},
  dataReady: false,
};

// ─── Reducer (state only, no persistence) ─────────────────────
function appReducer(state, action) {
  switch (action.type) {
    case 'SET_INITIAL_STATE':
      return { ...state, ...action.payload, dataReady: true };
    case 'ADD_LEAVES': {
      const n = action.payload;
      const leaves = state.leaves + n;
      const weeklyData = { ...state.weeklyData, leaves: state.weeklyData.leaves + n };
      return { ...state, leaves, weeklyData };
    }
    case 'INIT_WEEKLY':
      return { ...state, weeklyData: action.payload };
    case 'PICK_CHALLENGE':
      return { ...state, pickedChallenge: action.payload.id, pickedChallengeLeaves: action.payload.leaves };
    case 'CLEAR_CHALLENGE':
      return { ...state, pickedChallenge: null, pickedChallengeLeaves: 0 };
    case 'PICK_MOOD':
      return { ...state, pickedMoodEmoji: action.payload };
    case 'CLEAR_MOOD':
      return { ...state, pickedMoodEmoji: null };
    case 'SET_CURRENT_EVENT':
      return { ...state, currentEventId: action.payload };
    case 'SET_CURRENT_EX':
      return { ...state, currentEx: action.payload };
    case 'SET_BG_PREFS':
      return { ...state, bgPrefs: action.payload };
    case 'SET_WHEEL_VALUES':
      return { ...state, currentWheelValues: { ...action.payload } };
    case 'UPDATE_WHEEL_VALUE': {
      const { key, score } = action.payload;
      return { ...state, currentWheelValues: { ...state.currentWheelValues, [key]: score } };
    }
    case 'INIT_WHEEL_VALUES': {
      const existing = action.payload;
      const vals = {};
      EM_EMOTIONS.forEach((em) => (vals[em.key] = existing?.[em.key] ?? 5));
      return { ...state, currentWheelValues: vals };
    }
    case 'SET_PROFILE':
      return { ...state, profileData: action.payload };
    case 'SET_TODAY_CHALLENGE':
      return { ...state, todayChallenge: action.payload };
    case 'REDEEM_COFFEE': {
      const leaves = Math.max(0, state.leaves - 100);
      return { ...state, leaves };
    }
    case 'ADD_GOAL':
      return { ...state, customGoals: [...(state.customGoals || []), action.payload] };
    case 'ADD_DIARY_ENTRY':
      return { ...state, diary: [action.payload, ...(state.diary || [])] };
    case 'SET_DIARY':
      return { ...state, diary: action.payload || [] };
    case 'SET_ACTIVITY_LOGS':
      return { ...state, activityLogs: action.payload || [] };
    case 'ADD_ACTIVITY_LOG':
      return { ...state, activityLogs: [action.payload, ...(state.activityLogs || [])] };
    case 'SET_NOTIF_PREFS':
      return { ...state, notifPrefs: action.payload };
    case 'SET_PRIVACY_PREFS':
      return { ...state, privacyPrefs: action.payload };
    case 'SET_REGISTERED_EVENTS':
      return { ...state, registeredEventIds: action.payload || [] };
    case 'ADD_REGISTERED_EVENT':
      return { ...state, registeredEventIds: [...state.registeredEventIds, action.payload] };
    case 'SET_GOAL_TOTALS':
      return { ...state, goalTotals: action.payload || {} };
    case 'ADD_GOAL_ENTRY': {
      const { key, value } = action.payload;
      return { ...state, goalTotals: { ...state.goalTotals, [key]: (state.goalTotals[key] || 0) + value } };
    }
    case 'OPEN_OVERLAY':
      return { ...state, openOverlays: { ...state.openOverlays, [action.payload]: true } };
    case 'CLOSE_OVERLAY':
      return { ...state, openOverlays: { ...state.openOverlays, [action.payload]: false } };
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { user, profile } = useAuth();
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from Supabase when user is ready
  useEffect(() => {
    if (!user?.id) return;

    let cancelled = false;
    async function load() {
      try {
        const [profileData, leaves, weeklyData, todayChallenge, customGoals, prefs, diary, activityLogs, registeredEventIds, goalTotals] = await Promise.all([
          db.fetchProfile(user.id),
          db.fetchLeaves(user.id),
          db.fetchWeeklyLeaves(user.id),
          db.fetchTodayChallenge(user.id),
          db.fetchCustomGoals(user.id),
          db.fetchUserPreferences(user.id),
          db.fetchMoodDiary(user.id),
          db.fetchActivityLogs(user.id),
          db.fetchUserRegisteredEventIds(user.id),
          db.fetchGoalTotals(user.id),
        ]);

        if (cancelled) return;

        const profileToUse = profileData || profile ? { ...defaultProfile, ...profile, ...profileData } : defaultProfile;
        const bgPrefs = prefs?.bgPrefs || defaultBgPrefs;

        dispatch({
          type: 'SET_INITIAL_STATE',
          payload: {
            profileData: profileToUse,
            leaves: leaves ?? 0,
            weeklyData: weeklyData || { week: getISOWeek(), leaves: 0 },
            todayChallenge,
            customGoals: customGoals || [],
            bgPrefs,
            diary: diary || [],
            activityLogs: activityLogs || [],
            registeredEventIds: registeredEventIds || [],
            goalTotals: goalTotals || {},
            notifPrefs: prefs?.notifPrefs || initialState.notifPrefs,
            privacyPrefs: prefs?.privacyPrefs || initialState.privacyPrefs,
          },
        });
      } catch (err) {
        console.error('Error loading app data:', err);
        if (!cancelled) {
          dispatch({ type: 'SET_INITIAL_STATE', payload: { profileData: profile || defaultProfile } });
        }
      }
    }
    load();
    return () => { cancelled = true; };
  }, [user?.id]);

  // Re-check weekly on mount
  useEffect(() => {
    const thisWeek = getISOWeek();
    if (state.weeklyData?.week && state.weeklyData.week !== thisWeek) {
      dispatch({ type: 'INIT_WEEKLY', payload: { week: thisWeek, leaves: 0 } });
      if (user?.id) db.upsertWeeklyLeaves(user.id, thisWeek, 0);
    }
  }, []);

  // API: persisted operations
  const api = {
    addLeaves: useCallback(
      async (n) => {
        if (!user?.id) return;
        const newTotal = state.leaves + n;
        const week = getISOWeek();
        const newWeekly = state.weeklyData.leaves + n;
        await Promise.all([db.upsertLeaves(user.id, newTotal), db.upsertWeeklyLeaves(user.id, week, newWeekly)]);
        dispatch({ type: 'ADD_LEAVES', payload: n });
      },
      [user?.id, state.leaves, state.weeklyData.leaves]
    ),
    updateProfile: useCallback(
      async (payload) => {
        if (!user?.id) return;
        const updated = await db.updateProfile(user.id, payload);
        dispatch({ type: 'SET_PROFILE', payload: updated });
      },
      [user?.id]
    ),
    setTodayChallenge: useCallback(
      async (record) => {
        if (!user?.id) return;
        if (record) {
          await db.upsertTodayChallenge(user.id, record.id, new Date().toISOString());
        }
        dispatch({ type: 'SET_TODAY_CHALLENGE', payload: record });
      },
      [user?.id]
    ),
    addGoal: useCallback(
      async (goal) => {
        if (!user?.id) return;
        const created = await db.addCustomGoal(user.id, goal);
        dispatch({ type: 'ADD_GOAL', payload: { ...goal, ...created } });
      },
      [user?.id]
    ),
    setBgPrefs: useCallback(
      async (prefs) => {
        if (!user?.id) return;
        await db.upsertBgPrefs(user.id, prefs);
        dispatch({ type: 'SET_BG_PREFS', payload: prefs });
      },
      [user?.id]
    ),
    redeemCoffee: useCallback(
      async () => {
        if (!user?.id) return;
        await db.redeemCoffee(user.id);
        await db.upsertLeaves(user.id, Math.max(0, state.leaves - 100));
        dispatch({ type: 'REDEEM_COFFEE' });
      },
      [user?.id, state.leaves]
    ),
    addMoodEntry: useCallback(
      async (entry) => {
        if (!user?.id) return;
        await db.addMoodEntry(user.id, entry);
        dispatch({ type: 'ADD_DIARY_ENTRY', payload: entry });
      },
      [user?.id]
    ),
    setNotifPrefs: useCallback(
      async (prefs) => {
        if (!user?.id) return;
        await db.upsertNotifPrefs(user.id, prefs);
        dispatch({ type: 'SET_NOTIF_PREFS', payload: prefs });
      },
      [user?.id]
    ),
    setPrivacyPrefs: useCallback(
      async (prefs) => {
        if (!user?.id) return;
        await db.upsertPrivacyPrefs(user.id, prefs);
        dispatch({ type: 'SET_PRIVACY_PREFS', payload: prefs });
      },
      [user?.id]
    ),
    claimLoginBonus: useCallback(
      async () => {
        if (!user?.id) return false;
        return db.claimLoginBonus(user.id);
      },
      [user?.id]
    ),
    addGoalEntry: useCallback(
      async (goalKey, value) => {
        if (!user?.id) return;
        await db.addGoalEntry(user.id, goalKey, value);
        dispatch({ type: 'ADD_GOAL_ENTRY', payload: { key: goalKey, value } });
      },
      [user?.id]
    ),
    addActivityLog: useCallback(
      async (log) => {
        if (!user?.id) return;
        const created = await db.addActivityLog(user.id, log);
        dispatch({ type: 'ADD_ACTIVITY_LOG', payload: created });
      },
      [user?.id]
    ),
    markChallengeComplete: useCallback(
      async () => {
        if (!user?.id) return;
        await db.markChallengeComplete(user.id);
        const updated = { ...state.todayChallenge, done: true };
        dispatch({ type: 'SET_TODAY_CHALLENGE', payload: updated });
      },
      [user?.id, state.todayChallenge]
    ),
  };

  return (
    <AppContext.Provider value={{ state, dispatch, api, userId: user?.id }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
