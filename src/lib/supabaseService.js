/**
 * Supabase data service — all DB operations for NTT Wellness App
 */
import { supabase } from './supabase';
import { getISOWeek } from '../utils';

// ─── Profile ─────────────────────────────────────────
export async function fetchProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  if (error && error.code !== 'PGRST116') throw error;
  return data ? mapProfileFromDb(data) : null;
}

export async function updateProfile(userId, payload) {
  const { name, nickname, dept, email, role } = payload;
  const { data, error } = await supabase
    .from('profiles')
    .update({ name, nickname, dept, email, role, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
    .single();
  if (error) throw error;
  return mapProfileFromDb(data);
}

function mapProfileFromDb(row) {
  return {
    name: row.name || '',
    nickname: row.nickname || '',
    dept: row.dept || '',
    email: row.email || '',
    role: row.role || '',
    isAdmin: !!row.is_admin,
  };
}

// ─── Leaves ───────────────────────────────────────────
export async function fetchLeaves(userId) {
  const { data, error } = await supabase
    .from('leaves')
    .select('total_leaves')
    .eq('user_id', userId)
    .single();
  if (error && error.code !== 'PGRST116') throw error;
  return data ? data.total_leaves : 0;
}

export async function upsertLeaves(userId, totalLeaves) {
  const { error } = await supabase
    .from('leaves')
    .upsert(
      { user_id: userId, total_leaves: totalLeaves, updated_at: new Date().toISOString() },
      { onConflict: 'user_id' }
    );
  if (error) throw error;
}

// ─── Weekly leaves ───────────────────────────────────
export async function fetchWeeklyLeaves(userId) {
  const week = getISOWeek();
  const { data, error } = await supabase
    .from('weekly_leaves')
    .select('*')
    .eq('user_id', userId)
    .eq('week', week)
    .single();
  if (error && error.code !== 'PGRST116') throw error;
  return data ? { week: data.week, leaves: data.leaves } : { week, leaves: 0 };
}

export async function upsertWeeklyLeaves(userId, week, leaves) {
  const { error } = await supabase
    .from('weekly_leaves')
    .upsert(
      { user_id: userId, week, leaves, updated_at: new Date().toISOString() },
      { onConflict: 'user_id,week' }
    );
  if (error) throw error;
}

// ─── Today challenge ──────────────────────────────────
export async function fetchTodayChallenge(userId) {
  const today = new Date().toISOString().slice(0, 10);
  const { data, error } = await supabase
    .from('today_challenges')
    .select('*')
    .eq('user_id', userId)
    .eq('date', today)
    .single();
  if (error && error.code !== 'PGRST116') throw error;
  if (!data) return null;
  const def = await fetchChallengeDefinition(data.challenge_id);
  return {
    id: data.challenge_id,
    emoji: def?.emoji || '🌿',
    title: def?.title || '',
    desc: def?.description || def?.desc || '',
    leaves: def?.leaves || 10,
    date: new Date(data.date).toDateString(),
    done: data.done,
  };
}

export async function upsertTodayChallenge(userId, challengeId, dateStr) {
  const date = dateStr
    ? new Date(dateStr).toISOString().slice(0, 10)
    : new Date().toISOString().slice(0, 10);
  const def = await fetchChallengeDefinition(challengeId);
  const { error } = await supabase
    .from('today_challenges')
    .upsert(
      { user_id: userId, challenge_id: challengeId, date, done: false },
      { onConflict: 'user_id,date' }
    );
  if (error) throw error;
  return {
    id: challengeId,
    emoji: def?.emoji,
    title: def?.title,
    desc: def?.description || def?.desc,
    leaves: def?.leaves,
    date: new Date(date).toDateString(),
    done: false,
  };
}

export async function markChallengeComplete(userId) {
  const today = new Date().toISOString().slice(0, 10);
  const { error } = await supabase
    .from('today_challenges')
    .update({ done: true })
    .eq('user_id', userId)
    .eq('date', today);
  if (error) throw error;
}

export async function fetchChallengeDefinition(id) {
  const { data } = await supabase
    .from('challenge_definitions')
    .select('*')
    .eq('id', id)
    .single();
  return data;
}

// ─── Challenge definitions (all users read) ────────────
export async function fetchChallengeDefinitions() {
  const { data, error } = await supabase.from('challenge_definitions').select('*');
  if (error) throw error;
  const map = {};
  (data || []).forEach((c) => {
    map[c.id] = {
      id: c.id,
      emoji: c.emoji,
      title: c.title,
      desc: c.description ?? c.desc,
      leaves: c.leaves,
    };
  });
  return map;
}

// ─── Custom goals ─────────────────────────────────────
export async function fetchCustomGoals(userId) {
  const { data, error } = await supabase
    .from('custom_goals')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []).map((r) => ({
    id: r.id,
    name: r.name,
    category: r.category,
    target: r.target || '',
    deadline: r.deadline || null,
    progress: r.progress || 0,
    current: r.current || 'Just started',
  }));
}

export async function addCustomGoal(userId, goal) {
  const { data, error } = await supabase
    .from('custom_goals')
    .insert({
      user_id: userId,
      name: goal.name,
      category: goal.category,
      target: goal.target || '',
      deadline: goal.deadline || null,
      progress: goal.progress || 0,
      current: goal.current || 'Just started',
    })
    .select()
    .single();
  if (error) throw error;
  return {
    id: data.id,
    name: data.name,
    category: data.category,
    target: data.target,
    deadline: data.deadline,
    progress: data.progress,
    current: data.current,
  };
}

// ─── Mood diary ───────────────────────────────────────
export async function fetchMoodDiary(userId) {
  const { data, error } = await supabase
    .from('mood_diary')
    .select('*')
    .eq('user_id', userId)
    .order('ts', { ascending: false });
  if (error) throw error;
  return (data || []).map((r) => ({
    ts: r.ts,
    date: r.date || '',
    mood: { emoji: r.mood_emoji || '', label: r.mood_label || '' },
    note: r.note || '',
    wheel: r.wheel || {},
  }));
}

export async function addMoodEntry(userId, entry) {
  const { error } = await supabase.from('mood_diary').insert({
    user_id: userId,
    ts: entry.ts,
    date: entry.date || '',
    mood_emoji: entry.mood?.emoji || '',
    mood_label: entry.mood?.label || '',
    note: entry.note || '',
    wheel: entry.wheel || {},
  });
  if (error) throw error;
}

// ─── Activity logs ────────────────────────────────────
export async function fetchActivityLogs(userId) {
  const { data, error } = await supabase
    .from('activity_logs')
    .select('*')
    .eq('user_id', userId)
    .order('logged_at', { ascending: false })
    .limit(50);
  if (error) throw error;
  return (data || []).map((r) => ({
    id: r.id,
    activityType: r.activity_type,
    duration: r.duration_minutes,
    notes: r.notes || '',
    leavesEarned: r.leaves_earned,
    loggedAt: r.logged_at,
  }));
}

export async function addActivityLog(userId, log) {
  const { data, error } = await supabase
    .from('activity_logs')
    .insert({
      user_id: userId,
      activity_type: log.activityType,
      duration_minutes: log.duration,
      notes: log.notes || '',
      leaves_earned: log.leavesEarned || 5,
    })
    .select()
    .single();
  if (error) throw error;
  return {
    id: data.id,
    activityType: data.activity_type,
    duration: data.duration_minutes,
    notes: data.notes,
    leavesEarned: data.leaves_earned,
    loggedAt: data.logged_at,
  };
}

// ─── User preferences ──────────────────────────────────
export async function fetchUserPreferences(userId) {
  const { data, error } = await supabase
    .from('user_preferences')
    .select('*')
    .eq('user_id', userId)
    .single();
  if (error && error.code !== 'PGRST116') throw error;
  return data
    ? {
        bgPrefs: data.bg_prefs || { time: 'auto', season: 'auto' },
        notifPrefs: data.notif_prefs || {
          enabled: true, morning: true, lunch: false, evening: true, funFacts: true, challenge: true,
        },
        privacyPrefs: data.privacy_prefs || {
          anon: false, teamData: true, diaryPrivate: true, shareCompany: false,
        },
      }
    : null;
}

// Unified upsert — pass any subset of { bg_prefs, notif_prefs, privacy_prefs }
export async function upsertUserPreferences(userId, updates) {
  const { error } = await supabase
    .from('user_preferences')
    .upsert({ user_id: userId, ...updates }, { onConflict: 'user_id' });
  if (error) throw error;
}

export async function upsertBgPrefs(userId, bgPrefs) {
  return upsertUserPreferences(userId, { bg_prefs: bgPrefs });
}

export async function upsertNotifPrefs(userId, notifPrefs) {
  return upsertUserPreferences(userId, { notif_prefs: notifPrefs });
}

export async function upsertPrivacyPrefs(userId, privacyPrefs) {
  return upsertUserPreferences(userId, { privacy_prefs: privacyPrefs });
}

// ─── Login bonus ───────────────────────────────────────
export async function claimLoginBonus(userId) {
  const today = new Date().toISOString().slice(0, 10);
  const { data: existing } = await supabase
    .from('login_bonus_log')
    .select('id')
    .eq('user_id', userId)
    .eq('date', today)
    .single();
  if (existing) return false;
  await supabase
    .from('login_bonus_log')
    .insert({ user_id: userId, date: today, leaves_awarded: 5 });
  return true;
}

// ─── Coffee redemption ──────────────────────────────────
export async function redeemCoffee(userId) {
  await supabase
    .from('coffee_redemptions')
    .insert({ user_id: userId, leaves_spent: 100 });
}

// ─── Leaderboard — real users ─────────────────────────
export async function fetchLeaderboard(currentUserId) {
  const week = getISOWeek();
  // Query weekly_leaves joined to profiles for display name + dept
  const { data, error } = await supabase
    .from('weekly_leaves')
    .select(`
      user_id,
      leaves,
      profiles!inner ( id, name, nickname, dept )
    `)
    .eq('week', week)
    .order('leaves', { ascending: false })
    .limit(25);
  if (error) throw error;

  // Also fetch privacy prefs to respect anon mode
  const userIds = (data || []).map((r) => r.user_id);
  let anonSet = new Set();
  if (userIds.length) {
    const { data: prefs } = await supabase
      .from('user_preferences')
      .select('user_id, privacy_prefs')
      .in('user_id', userIds);
    (prefs || []).forEach((p) => {
      if (p.privacy_prefs?.anon) anonSet.add(p.user_id);
    });
  }

  return (data || []).map((r) => {
    const isAnon = anonSet.has(r.user_id);
    const p = r.profiles;
    return {
      userId: r.user_id,
      displayName: isAnon ? 'Anonymous' : (p.nickname?.trim() || p.name || 'User'),
      dept: isAnon ? '' : (p.dept || ''),
      leaves: r.leaves,
      isCurrentUser: r.user_id === currentUserId,
    };
  });
}

// ─── Events (all users read) ───────────────────────────
export async function fetchEvents() {
  const { data, error } = await supabase.from('events').select('*').order('created_at');
  if (error) throw error;
  const map = {};
  (data || []).forEach((e) => {
    map[e.id] = {
      id: e.id,
      badge: e.badge,
      title: e.title,
      desc: e.description ?? e.desc,
      date: e.event_date ?? e.date,
      location: e.location,
      joined: e.joined,
    };
  });
  return map;
}

export async function fetchEventRegistrationCount(eventId) {
  const { count, error } = await supabase
    .from('event_registrations')
    .select('*', { count: 'exact', head: true })
    .eq('event_id', eventId);
  if (error) throw error;
  return count || 0;
}

export async function fetchUserRegisteredEventIds(userId) {
  const { data, error } = await supabase
    .from('event_registrations')
    .select('event_id')
    .eq('user_id', userId);
  if (error) throw error;
  return (data || []).map((r) => r.event_id);
}

// ─── Event registrations ───────────────────────────────
export async function addEventRegistration(userId, reg) {
  const { error } = await supabase.from('event_registrations').insert({
    event_id: reg.eventId,
    user_id: userId,
    name: reg.name,
    email: reg.email,
    dept: reg.dept || '',
    attendance: reg.attendance || 'In Person',
  });
  if (error) throw error;
}

// ─── Admin: events ─────────────────────────────────────
export async function adminUpsertEvent(id, event) {
  const { error } = await supabase
    .from('events')
    .upsert(
      {
        id,
        badge: event.badge || 'EVENT',
        title: event.title,
        description: event.desc || '',
        event_date: event.date || '',
        location: event.location || '',
        joined: event.joined || 0,
        is_custom: true,
      },
      { onConflict: 'id' }
    );
  if (error) throw error;
}

export async function adminDeleteEvent(id) {
  const { error } = await supabase.from('events').delete().eq('id', id);
  if (error) throw error;
}

// ─── Admin: challenges ────────────────────────────────
export async function adminUpsertChallenge(id, challenge) {
  const { error } = await supabase
    .from('challenge_definitions')
    .upsert(
      {
        id,
        emoji: challenge.emoji || '🌿',
        title: challenge.title,
        description: challenge.desc || '',
        leaves: challenge.leaves || 10,
        is_custom: true,
      },
      { onConflict: 'id' }
    );
  if (error) throw error;
}

export async function adminDeleteChallenge(id) {
  const { error } = await supabase.from('challenge_definitions').delete().eq('id', id);
  if (error) throw error;
}

// ─── Admin: registrations ──────────────────────────────
export async function fetchEventRegistrations(eventId = null) {
  let q = supabase
    .from('event_registrations')
    .select('*')
    .order('created_at', { ascending: false });
  if (eventId) q = q.eq('event_id', eventId);
  const { data, error } = await q;
  if (error) throw error;
  return (data || []).map((r) => ({
    id: r.id,
    eventId: r.event_id,
    name: r.name,
    email: r.email,
    dept: r.dept || '',
    attendance: r.attendance || 'In Person',
    createdAt: r.created_at,
  }));
}

export async function adminDeleteRegistration(id) {
  const { error } = await supabase.from('event_registrations').delete().eq('id', id);
  if (error) throw error;
}

// ─── Goal entries ─────────────────────────────────────────
export async function fetchGoalTotals(userId) {
  const { data, error } = await supabase
    .from('goal_entries')
    .select('goal_key, value')
    .eq('user_id', userId);
  if (error) throw error;
  const totals = {};
  (data || []).forEach((r) => {
    totals[r.goal_key] = (totals[r.goal_key] || 0) + Number(r.value);
  });
  return totals;
}

export async function addGoalEntry(userId, goalKey, value, note = '') {
  const { error } = await supabase.from('goal_entries').insert({
    user_id: userId,
    goal_key: goalKey,
    value,
    note,
  });
  if (error) throw error;
}
