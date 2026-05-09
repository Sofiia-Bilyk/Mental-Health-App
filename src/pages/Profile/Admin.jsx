import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';
import { useToast } from '../../context/ToastContext';

const EVENT_BADGES = ['CLASS', 'SEMINAR', 'CHALLENGE', 'WORKSHOP', 'EVENT'];

function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .slice(0, 40);
}

export default function Admin() {
  const navigate = useNavigate();
  const { state } = useApp();
  const { events, challenges, registrations, getRegistrationsForEvent, dispatch, loading } = useAdmin();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState('events');
  const [editingEventId, setEditingEventId] = useState(null);
  const [editingChallengeId, setEditingChallengeId] = useState(null);
  const [showEventForm, setShowEventForm] = useState(false);
  const [showChallengeForm, setShowChallengeForm] = useState(false);
  const [viewRegEventId, setViewRegEventId] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (state.dataReady && !state.profileData?.isAdmin) {
      navigate('/profile', { replace: true });
    }
  }, [state.profileData?.isAdmin, state.dataReady, navigate]);

  const eventList = Object.entries(events);
  const challengeList = Object.entries(challenges);
  const editingEvent = editingEventId ? events[editingEventId] : null;
  const editingChallenge = editingChallengeId ? challenges[editingChallengeId] : null;

  const handleSaveEvent = async (e) => {
    e.preventDefault();
    const form = e.target;
    const titleVal = form.title.value.trim();
    if (!titleVal) { toast('Please enter a title 🌱'); return; }
    const id = editingEventId || slugify(titleVal) || `event-${Date.now()}`;
    const event = {
      badge: form.badge.value || 'EVENT',
      title: titleVal,
      desc: form.desc.value.trim(),
      date: form.date.value.trim(),
      location: form.location.value.trim(),
      joined: parseInt(form.joined.value, 10) || 0,
    };
    setSaving(true);
    try {
      await dispatch({ type: 'SET_EVENT', payload: { id, event } });
      toast('Event saved! ✓');
      setShowEventForm(false);
      setEditingEventId(null);
    } catch (err) {
      toast(err?.message || 'Failed to save event');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveChallenge = async (e) => {
    e.preventDefault();
    const form = e.target;
    const titleVal = form.title.value.trim();
    if (!titleVal) { toast('Please enter a title 🌱'); return; }
    const id = editingChallengeId || slugify(titleVal) || `challenge-${Date.now()}`;
    const challenge = {
      emoji: form.emoji.value.trim() || '🌿',
      title: titleVal,
      desc: form.desc.value.trim(),
      leaves: parseInt(form.leaves.value, 10) || 10,
    };
    setSaving(true);
    try {
      await dispatch({ type: 'SET_CHALLENGE', payload: { id, challenge } });
      toast('Challenge saved! ✓');
      setShowChallengeForm(false);
      setEditingChallengeId(null);
    } catch (err) {
      toast(err?.message || 'Failed to save challenge');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteEvent = async (id) => {
    if (!window.confirm('Remove this event?')) return;
    try {
      await dispatch({ type: 'DELETE_EVENT', payload: id });
      toast('Event removed');
      if (viewRegEventId === id) setViewRegEventId(null);
    } catch (err) {
      toast(err?.message || 'Failed to delete');
    }
  };

  const handleDeleteChallenge = async (id) => {
    if (!window.confirm('Remove this challenge?')) return;
    try {
      await dispatch({ type: 'DELETE_CHALLENGE', payload: id });
      toast('Challenge removed');
    } catch (err) {
      toast(err?.message || 'Failed to delete');
    }
  };

  const handleDeleteRegistration = async (id) => {
    if (!window.confirm('Remove this registration?')) return;
    try {
      await dispatch({ type: 'DELETE_REGISTRATION', payload: id });
      toast('Registration removed');
    } catch (err) {
      toast(err?.message || 'Failed to delete');
    }
  };

  return (
    <section className="page">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button type="button" className="btn-ghost" style={{ padding: '6px 12px' }} onClick={() => navigate('/profile')}>
          ← Back
        </button>
        <div>
          <h1 className="pg-title" style={{ margin: 0 }}>⚙️ Control Mode</h1>
          <p style={{ fontSize: 12, color: 'var(--muted)', margin: '2px 0 0' }}>Admin dashboard</p>
        </div>
      </div>

      {/* Tab bar — matches Track page style */}
      <div className="tab-row" style={{ marginBottom: 18 }}>
        {['events', 'challenges', 'registrations'].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => { setActiveTab(tab); setViewRegEventId(null); }}
          >
            {tab === 'events' ? '📅 Events' : tab === 'challenges' ? '🏆 Challenges' : '📋 Registrations'}
          </button>
        ))}
      </div>

      {/* ═══ EVENTS TAB ═══ */}
      {activeTab === 'events' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <p className="sec-label" style={{ margin: 0 }}>All Events</p>
            <button
              type="button"
              className="btn-pri"
              style={{ fontSize: 13 }}
              onClick={() => { setShowEventForm(true); setEditingEventId(null); }}
            >
              + New Event
            </button>
          </div>

          {showEventForm && (
            <form onSubmit={handleSaveEvent} className="card" style={{ marginBottom: 16 }}>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', marginBottom: 14 }}>
                {editingEventId ? 'Edit Event' : 'New Event'}
              </h3>
              <div className="fgroup">
                <label className="flabel">Badge Type</label>
                <select className="fselect" name="badge" defaultValue={editingEvent?.badge || 'EVENT'}>
                  {EVENT_BADGES.map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div className="fgroup">
                <label className="flabel">Title *</label>
                <input
                  className="finput"
                  name="title"
                  required
                  defaultValue={editingEvent?.title}
                  placeholder="e.g. Morning Yoga Session"
                />
              </div>
              <div className="fgroup">
                <label className="flabel">Description</label>
                <textarea
                  className="ftextarea"
                  name="desc"
                  rows={3}
                  defaultValue={editingEvent?.desc}
                  placeholder="Brief description of the event…"
                />
              </div>
              <div className="fgroup">
                <label className="flabel">Date &amp; Time</label>
                <input
                  className="finput"
                  name="date"
                  defaultValue={editingEvent?.date}
                  placeholder="e.g. June 12, 2024 · 8:00 AM"
                />
              </div>
              <div className="fgroup">
                <label className="flabel">Location</label>
                <input
                  className="finput"
                  name="location"
                  defaultValue={editingEvent?.location}
                  placeholder="e.g. 3F Wellness Room"
                />
              </div>
              <div className="fgroup">
                <label className="flabel">Starting joined count</label>
                <input
                  className="finput"
                  type="number"
                  name="joined"
                  min={0}
                  defaultValue={editingEvent?.joined ?? 0}
                />
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <button type="submit" className="btn-pri" disabled={saving}>
                  {saving ? 'Saving…' : 'Save Event'}
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => { setShowEventForm(false); setEditingEventId(null); }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {loading ? (
            <div style={{ textAlign: 'center', padding: 32, color: 'var(--text2)' }}>Loading events…</div>
          ) : eventList.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 24, color: 'var(--text2)' }}>
              No events yet. Create your first event above.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {eventList.map(([id, ev]) => {
                const regCount = getRegistrationsForEvent(id).length;
                return (
                  <div key={id} className="card" style={{ padding: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                          <span className={`badge badge-blue`}>{ev.badge || 'EVENT'}</span>
                          <strong style={{ color: 'var(--text)', fontSize: 14 }}>{ev.title}</strong>
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text2)' }}>
                          📅 {ev.date}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text2)' }}>
                          📍 {ev.location}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--primary)', marginTop: 4 }}>
                          👥 {regCount} registered
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
                        <button
                          type="button"
                          className="btn-ghost"
                          style={{ fontSize: 12, padding: '4px 10px' }}
                          onClick={() => {
                            setEditingEventId(id);
                            setShowEventForm(true);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn-ghost"
                          style={{ fontSize: 12, padding: '4px 10px', color: '#c62828' }}
                          onClick={() => handleDeleteEvent(id)}
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          className="btn-pri"
                          style={{ fontSize: 12, padding: '4px 10px' }}
                          onClick={() => { setViewRegEventId(id); setActiveTab('registrations'); }}
                        >
                          Regs
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* ═══ CHALLENGES TAB ═══ */}
      {activeTab === 'challenges' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <p className="sec-label" style={{ margin: 0 }}>Daily Challenges</p>
            <button
              type="button"
              className="btn-pri"
              style={{ fontSize: 13 }}
              onClick={() => { setShowChallengeForm(true); setEditingChallengeId(null); }}
            >
              + New Challenge
            </button>
          </div>

          {showChallengeForm && (
            <form onSubmit={handleSaveChallenge} className="card" style={{ marginBottom: 16 }}>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', marginBottom: 14 }}>
                {editingChallengeId ? 'Edit Challenge' : 'New Challenge'}
              </h3>
              <div className="fgroup">
                <label className="flabel">Emoji</label>
                <input
                  className="finput"
                  name="emoji"
                  defaultValue={editingChallenge?.emoji || '🌿'}
                  placeholder="🌿"
                  maxLength={4}
                  style={{ maxWidth: 80 }}
                />
              </div>
              <div className="fgroup">
                <label className="flabel">Title *</label>
                <input
                  className="finput"
                  name="title"
                  required
                  defaultValue={editingChallenge?.title}
                  placeholder="e.g. Drink 8 Glasses Today"
                />
              </div>
              <div className="fgroup">
                <label className="flabel">Description</label>
                <input
                  className="finput"
                  name="desc"
                  defaultValue={editingChallenge?.desc}
                  placeholder="Short motivating description"
                />
              </div>
              <div className="fgroup">
                <label className="flabel">🍃 Leaves Reward</label>
                <input
                  className="finput"
                  type="number"
                  name="leaves"
                  min={1}
                  max={100}
                  defaultValue={editingChallenge?.leaves ?? 10}
                  style={{ maxWidth: 100 }}
                />
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <button type="submit" className="btn-pri" disabled={saving}>
                  {saving ? 'Saving…' : 'Save Challenge'}
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => { setShowChallengeForm(false); setEditingChallengeId(null); }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {loading ? (
            <div style={{ textAlign: 'center', padding: 32, color: 'var(--text2)' }}>Loading challenges…</div>
          ) : challengeList.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 24, color: 'var(--text2)' }}>
              No challenges yet. Create your first challenge above.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {challengeList.map(([id, ch]) => (
                <div key={id} className="card" style={{ padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: 22 }}>{ch.emoji || '🌿'}</span>
                        <strong style={{ color: 'var(--text)', fontSize: 14 }}>{ch.title}</strong>
                      </div>
                      {ch.desc && (
                        <p style={{ fontSize: 12, color: 'var(--text2)', margin: '0 0 4px' }}>{ch.desc}</p>
                      )}
                      <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>
                        🍃 {ch.leaves || 10} leaves
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
                      <button
                        type="button"
                        className="btn-ghost"
                        style={{ fontSize: 12, padding: '4px 10px' }}
                        onClick={() => { setEditingChallengeId(id); setShowChallengeForm(true); }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-ghost"
                        style={{ fontSize: 12, padding: '4px 10px', color: '#c62828' }}
                        onClick={() => handleDeleteChallenge(id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* ═══ REGISTRATIONS TAB ═══ */}
      {activeTab === 'registrations' && (
        <>
          {viewRegEventId ? (
            <div style={{ marginBottom: 12 }}>
              <button
                type="button"
                className="btn-ghost"
                style={{ fontSize: 13 }}
                onClick={() => setViewRegEventId(null)}
              >
                ← All events
              </button>
            </div>
          ) : (
            <p className="sec-label">All Registrations by Event</p>
          )}

          {(
            viewRegEventId
              ? [[viewRegEventId, events[viewRegEventId] || { title: viewRegEventId }]]
              : eventList
          ).map(([id, ev]) => {
            const regs = getRegistrationsForEvent(id);
            return (
              <div key={id} className="card" style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <div>
                    <strong style={{ color: 'var(--text)', fontSize: 14 }}>{ev?.title || id}</strong>
                    <p style={{ fontSize: 12, color: 'var(--muted)', margin: '2px 0 0' }}>
                      {regs.length} registration{regs.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                {regs.length === 0 ? (
                  <p style={{ fontSize: 13, color: 'var(--text2)', textAlign: 'center', padding: '12px 0' }}>
                    No registrations yet.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {regs.map((r) => (
                      <div
                        key={r.id}
                        style={{
                          padding: '10px 12px',
                          background: 'var(--bg2)',
                          borderRadius: 10,
                          fontSize: 13,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ fontWeight: 700, color: 'var(--text)' }}>{r.name}</div>
                            <div style={{ color: 'var(--text2)', marginTop: 2 }}>{r.email}</div>
                            <div style={{ color: 'var(--muted)', marginTop: 2, fontSize: 12 }}>
                              {r.dept} · {r.attendance}
                            </div>
                            <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                              {new Date(r.createdAt).toLocaleString()}
                            </div>
                          </div>
                          <button
                            type="button"
                            className="btn-ghost"
                            style={{ fontSize: 11, padding: '3px 8px', color: '#c62828', flexShrink: 0 }}
                            onClick={() => handleDeleteRegistration(r.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </>
      )}
    </section>
  );
}
