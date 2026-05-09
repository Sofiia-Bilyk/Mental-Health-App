import { createClient } from '@supabase/supabase-js';
import { processLock } from '@supabase/auth-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

// Use processLock (in-memory) instead of navigator.locks (Web Locks API).
// navigator.locks creates orphaned locks under React 19 StrictMode double-mount,
// causing getSession() / INITIAL_SESSION to queue indefinitely → loading never resolves.
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    lock: processLock,
    detectSessionInUrl: true,
  },
});
