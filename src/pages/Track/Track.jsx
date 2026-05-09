import { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { useLeaves } from '../../hooks/useLeaves';
import { useOverlay } from '../../hooks/useOverlay';
import { useToast } from '../../context/ToastContext';
import { EM_EMOTIONS } from '../../data';
import { drawWheelSVG } from '../../utils/emotionWheel';
import { useLanguage } from '../../i18n/LanguageContext';

function getLast7Days() {
  const today = new Date();
  const dow = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((dow + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().slice(0, 10);
  });
}

export default function Track() {
  const { state, api } = useApp();
  const { leaves, addLeaves } = useLeaves();
  const { open: openLeaderboard } = useOverlay('leaderboard');
  const { open: openAllLogs } = useOverlay('allLogs');
  const toast = useToast();
  const { t } = useLanguage();
  const emotionLabels = t('emotions');

  const [showForm, setShowForm] = useState(false);
  const [tab, setTab] = useState('activity');
  const [activityType, setActivityType] = useState('Walking');
  const [duration, setDuration] = useState(30);
  const [activityNote, setActivityNote] = useState('');
  const [moodTrack, setMoodTrack] = useState('');
  const [stressLevel, setStressLevel] = useState(5);
  const [moodNote, setMoodNote] = useState('');
  const [saving, setSaving] = useState(false);

  const wheelRef = useRef(null);
  const [wheelCaption, setWheelCaption] = useState('');

  const diary = state?.diary || [];
  const activityLogs = state?.activityLogs || [];

  const DAY_LABELS = t('track.dayLabels');
  const activityTypes = t('track.activityTypes');
  const moodOpts = t('track.moodOpts');

  const last7 = getLast7Days();
  const barData = last7.map((dateStr) => {
    const dayLogs = activityLogs.filter((l) => l.loggedAt?.slice(0, 10) === dateStr);
    const total = dayLogs.reduce((s, l) => s + (l.duration || 0), 0);
    return Math.min(total, 120);
  });
  const maxBar = Math.max(...barData, 10);

  const weeklyMinutes = barData.reduce((s, v) => s + v, 0);
  const totalActivities = activityLogs.length;
  const moodEntries = diary.length;

  const renderTrackWheel = () => {
    const withWheel = diary.filter((e) => e.wheel && Object.keys(e.wheel).length > 0);
    if (withWheel.length === 0) {
      const zeros = {};
      EM_EMOTIONS.forEach((em) => (zeros[em.key] = 0));
      if (wheelRef.current) drawWheelSVG(wheelRef.current, zeros, false, null, emotionLabels);
      setWheelCaption(t('track.wheelCaption'));
      return;
    }
    const avgs = {};
    EM_EMOTIONS.forEach((em) => {
      avgs[em.key] =
        Math.round(
          (withWheel.reduce((s, e) => s + (e.wheel[em.key] || 0), 0) / withWheel.length) * 10
        ) / 10;
    });
    if (wheelRef.current) drawWheelSVG(wheelRef.current, avgs, false, null, emotionLabels);
    setWheelCaption(
      t('track.wheelCaptionAvg', { count: withWheel.length, s: withWheel.length !== 1 ? 's' : '' })
    );
  };

  useEffect(() => { renderTrackWheel(); }, [diary, emotionLabels]);

  useEffect(() => {
    const handler = () => renderTrackWheel();
    window.addEventListener('refreshTrackWheel', handler);
    return () => window.removeEventListener('refreshTrackWheel', handler);
  }, [diary]);

  const saveEntry = async () => {
    setSaving(true);
    try {
      if (tab === 'activity') {
        const log = {
          activityType,
          duration,
          notes: activityNote.trim(),
          leavesEarned: 5,
        };
        if (api?.addActivityLog) {
          await api.addActivityLog(log);
          await addLeaves(5);
        } else {
          addLeaves(5);
        }
        toast(t('track.toastActivityLogged', { type: activityType }));
        setActivityNote('');
      } else {
        addLeaves(5);
        toast(t('track.toastWellnessSaved'));
        setMoodNote('');
        setMoodTrack('');
      }
      setShowForm(false);
    } catch (err) {
      toast(err?.message || 'Failed to save entry');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="page">
      <div className="track-hdr">
        <div>
          <h1 className="pg-title">{t('track.title')}</h1>
          <p className="pg-sub">{t('track.subtitle')}</p>
        </div>
        <button type="button" className="rank-btn" onClick={openLeaderboard}>
          {t('track.leafLeaders')}
        </button>
      </div>

      <p className="sec-label">{t('track.yourStats')}</p>
      <div className="stats-2col">
        <div className="sc">
          <h4>{t('track.thisWeek')}</h4>
          <div className="sv">{weeklyMinutes}</div>
          <div className="ss">{t('track.minutesActive')}</div>
        </div>
        <div className="sc">
          <h4>{t('track.leavesEarned')}</h4>
          <div className="sv">{leaves}</div>
          <div className="ss">{t('track.totalCollected')}</div>
        </div>
        <div className="sc">
          <h4>{t('track.activities')}</h4>
          <div className="sv">{totalActivities}</div>
          <div className="ss">{t('track.loggedTotal')}</div>
        </div>
        <div className="sc">
          <h4>{t('track.moodLogs')}</h4>
          <div className="sv">{moodEntries}</div>
          <div className="ss">{t('track.diaryEntries')}</div>
        </div>
      </div>

      <div className="card">
        <p className="sec-label" style={{ marginTop: 0 }}>
          {t('track.activityMins')}
        </p>
        <div className="bar-chart">
          {DAY_LABELS.map((day, i) => (
            <div key={day} className="bar-col">
              <div
                className="bar-fill"
                style={{ height: maxBar > 0 ? `${(barData[i] / maxBar) * 100}%` : '0%' }}
                title={`${barData[i]} min`}
              />
              <div className="bar-lbl">{day}</div>
            </div>
          ))}
        </div>
        {weeklyMinutes === 0 && (
          <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 6, textAlign: 'center' }}>
            {t('track.noActivity')}
          </div>
        )}
      </div>

      <p className="sec-label">{t('track.wheelOfEmotions')}</p>
      <div className="card" style={{ padding: 18, textAlign: 'center' }}>
        <div className="wheel-wrap">
          <svg
            ref={wheelRef}
            viewBox="0 0 460 460"
            style={{ width: 'min(260px, 100%)', height: 'auto', display: 'block', margin: '0 auto' }}
          />
          <div className="wheel-caption">{wheelCaption}</div>
        </div>
        <button
          type="button"
          className="btn-ghost"
          style={{ marginTop: 10, width: '100%' }}
          onClick={openAllLogs}
        >
          {t('track.seeAllLogs')}
        </button>
      </div>

      {activityLogs.length > 0 && (
        <>
          <p className="sec-label">{t('track.recentActivity')}</p>
          <div className="card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {activityLogs.slice(0, 5).map((log) => (
                <div
                  key={log.id}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}
                >
                  <div>
                    <span style={{ color: 'var(--text2)' }}>
                      {log.activityType} · {log.duration} min
                    </span>
                    {log.notes && (
                      <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                        {log.notes}
                      </div>
                    )}
                  </div>
                  <span className="badge badge-green">+{log.leavesEarned} 🍃</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <button
        type="button"
        className="add-data-btn"
        onClick={() => setShowForm(!showForm)}
      >
        {t('track.addNewData')}
      </button>

      {showForm && (
        <div className="card">
          <div className="tab-row">
            <button
              type="button"
              className={`tab-btn ${tab === 'activity' ? 'active' : ''}`}
              onClick={() => setTab('activity')}
            >
              {t('track.activity')}
            </button>
            <button
              type="button"
              className={`tab-btn ${tab === 'mood' ? 'active' : ''}`}
              onClick={() => setTab('mood')}
            >
              {t('track.moodStress')}
            </button>
          </div>

          {tab === 'activity' && (
            <div>
              <div className="fgroup">
                <label className="flabel">{t('track.activityType')}</label>
                <select
                  className="fselect"
                  value={activityType}
                  onChange={(e) => setActivityType(e.target.value)}
                >
                  {activityTypes.map((at) => (
                    <option key={at.value} value={at.value}>{at.label}</option>
                  ))}
                </select>
              </div>
              <div className="fgroup">
                <label className="flabel">{t('track.duration')}</label>
                <input
                  type="range"
                  min="5"
                  max="120"
                  value={duration}
                  step="5"
                  onChange={(e) => setDuration(Number(e.target.value))}
                />
                <div className="slider-val">{duration} {t('track.minutes')}</div>
              </div>
              <div className="fgroup">
                <label className="flabel">{t('track.notesOptional')}</label>
                <textarea
                  className="ftextarea"
                  placeholder={t('track.howFeeling')}
                  value={activityNote}
                  onChange={(e) => setActivityNote(e.target.value)}
                />
              </div>
              <button type="button" className="btn-pri" onClick={saveEntry} disabled={saving}>
                {saving ? t('track.saving') : t('track.saveEntry')}
              </button>
            </div>
          )}

          {tab === 'mood' && (
            <div>
              <div className="fgroup">
                <label className="flabel">{t('track.currentMood')}</label>
                <div className="mood-grid" style={{ justifyContent: 'flex-start', gap: 8, margin: '10px 0' }}>
                  {moodOpts.map(({ emoji }) => (
                    <div
                      key={emoji}
                      className={`mood-opt ${moodTrack === emoji ? 'picked' : ''}`}
                      onClick={() => setMoodTrack(emoji)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && setMoodTrack(emoji)}
                    >
                      <span className="me">{emoji}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="fgroup">
                <label className="flabel">{t('track.stressLevel')}</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={stressLevel}
                  onChange={(e) => setStressLevel(Number(e.target.value))}
                />
                <div className="slider-val">{stressLevel} / 10</div>
              </div>
              <div className="fgroup">
                <label className="flabel">{t('track.notesOptional')}</label>
                <textarea
                  className="ftextarea"
                  placeholder={t('track.whatsOnMind')}
                  value={moodNote}
                  onChange={(e) => setMoodNote(e.target.value)}
                />
              </div>
              <button type="button" className="btn-pri" onClick={saveEntry} disabled={saving}>
                {saving ? t('track.saving') : t('track.saveEntry')}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
