import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchProfile(userId) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      if (error) {
        console.error('Error fetching profile:', error);
        setProfile(null);
        return;
      }
      setProfile({
        name: data?.name || '',
        nickname: data?.nickname || '',
        dept: data?.dept || '',
        email: data?.email || '',
        role: data?.role || '',
        isAdmin: !!data?.is_admin,
      });
    } catch (err) {
      console.error('fetchProfile error:', err);
      setProfile(null);
    }
  }

  useEffect(() => {
    // Use onAuthStateChange as the single source of truth for session state.
    // It fires INITIAL_SESSION on every mount (even StrictMode re-mounts),
    // avoiding the navigator.locks deadlock that getSession() causes.
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, s) => {
        setSession(s);
        if (s?.user) {
          await fetchProfile(s.user.id);
        } else {
          setProfile(null);
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  async function signUp(email, password, metadata = {}) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: metadata },
    });
    if (error) throw error;
    return data;
  }

  async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  const value = {
    session,
    user: session?.user,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    isAuthenticated: !!session,
    isAdmin: !!profile?.isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
