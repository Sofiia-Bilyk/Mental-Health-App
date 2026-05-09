import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import * as db from '../lib/supabaseService';

const initialState = {
  events: {},
  challenges: {},
  registrations: [],
  loading: true,
};

function adminReducer(state, action) {
  switch (action.type) {
    case 'SET_EVENTS':
      return { ...state, events: action.payload };
    case 'SET_CHALLENGES':
      return { ...state, challenges: action.payload };
    case 'SET_REGISTRATIONS':
      return { ...state, registrations: action.payload };
    case 'ADD_EVENT': {
      const { id, event } = action.payload;
      return { ...state, events: { ...state.events, [id]: { ...event, id } } };
    }
    case 'REMOVE_EVENT': {
      const { [action.payload]: _, ...rest } = state.events;
      return { ...state, events: rest };
    }
    case 'ADD_CHALLENGE': {
      const { id, challenge } = action.payload;
      return { ...state, challenges: { ...state.challenges, [id]: { ...challenge, id } } };
    }
    case 'REMOVE_CHALLENGE': {
      const { [action.payload]: _, ...rest } = state.challenges;
      return { ...state, challenges: rest };
    }
    case 'ADD_REGISTRATION':
      return { ...state, registrations: [...state.registrations, action.payload] };
    case 'REMOVE_REGISTRATION':
      return { ...state, registrations: state.registrations.filter((r) => r.id !== action.payload) };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
}

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const { isAdmin } = useAuth();
  const [state, dispatch] = useReducer(adminReducer, initialState);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [events, challenges] = await Promise.all([
          db.fetchEvents(),
          db.fetchChallengeDefinitions(),
        ]);
        if (cancelled) return;
        dispatch({ type: 'SET_EVENTS', payload: events || {} });
        dispatch({ type: 'SET_CHALLENGES', payload: challenges || {} });
        if (isAdmin) {
          const regs = await db.fetchEventRegistrations();
          if (!cancelled) dispatch({ type: 'SET_REGISTRATIONS', payload: regs || [] });
        }
      } catch (err) {
        console.error('Error loading admin data:', err);
      } finally {
        if (!cancelled) dispatch({ type: 'SET_LOADING', payload: false });
      }
    }
    load();
    return () => { cancelled = true; };
  }, [isAdmin]);

  const getRegistrationsForEvent = useCallback(
    (eventId) => state.registrations.filter((r) => r.eventId === eventId),
    [state.registrations]
  );

  const getJoinedCount = useCallback(
    (eventId) => getRegistrationsForEvent(eventId).length,
    [getRegistrationsForEvent]
  );

  const dispatchEvent = useCallback(async (action) => {
    if (action.type === 'SET_EVENT') {
      const { id, event } = action.payload;
      await db.adminUpsertEvent(id, event);
      dispatch({ type: 'ADD_EVENT', payload: { id, event: { ...event, id } } });
    } else if (action.type === 'DELETE_EVENT') {
      await db.adminDeleteEvent(action.payload);
      dispatch({ type: 'REMOVE_EVENT', payload: action.payload });
    }
  }, []);

  const dispatchChallenge = useCallback(async (action) => {
    if (action.type === 'SET_CHALLENGE') {
      const { id, challenge } = action.payload;
      await db.adminUpsertChallenge(id, challenge);
      dispatch({ type: 'ADD_CHALLENGE', payload: { id, challenge: { ...challenge, id } } });
    } else if (action.type === 'DELETE_CHALLENGE') {
      await db.adminDeleteChallenge(action.payload);
      dispatch({ type: 'REMOVE_CHALLENGE', payload: action.payload });
    }
  }, []);

  const dispatchRegistration = useCallback(async (action) => {
    if (action.type === 'DELETE_REGISTRATION') {
      await db.adminDeleteRegistration(action.payload);
      dispatch({ type: 'REMOVE_REGISTRATION', payload: action.payload });
    }
  }, []);

  const adminDispatch = useCallback(
    async (action) => {
      if (['SET_EVENT', 'DELETE_EVENT'].includes(action.type)) {
        await dispatchEvent(action);
      } else if (['SET_CHALLENGE', 'DELETE_CHALLENGE'].includes(action.type)) {
        await dispatchChallenge(action);
      } else if (action.type === 'DELETE_REGISTRATION') {
        await dispatchRegistration(action);
      }
    },
    [dispatchEvent, dispatchChallenge, dispatchRegistration]
  );

  const value = {
    ...state,
    events: state.events,
    challenges: state.challenges,
    registrations: state.registrations,
    getRegistrationsForEvent,
    getJoinedCount,
    dispatch: adminDispatch,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
}
