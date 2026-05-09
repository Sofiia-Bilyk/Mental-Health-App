import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useToast } from '../../context/ToastContext';
import { GOAL_DEFS } from '../../data/goalDefs';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  MountainProgress,
  RunnerProgress,
  GardenProgress,
  WaterProgress,
  MoonProgress,
  ChallengeIllus,
} from '../../components/ChallengeProgress';

const progressComponents = {
  activity_min: RunnerProgress,
  steps: MountainProgress,
  veggie: GardenProgress,
  hydration: WaterProgress,
  meditation: MoonProgress,
};

function formatCurrent(value, unit) {
  return `${Number(value).toLocaleString()} ${unit}`;
}

function GoalEntryForm({ goalKey, onClose }) {
  const { api } = useApp();
  const toast = useToast();
  const { t } = useLanguage();
  const def = GOAL_DEFS[goalKey];
  const goalT = t(`goalDefs.${goalKey}`);
  const [value, setValue] = useState('');

  const submit = async () => {
    const num = Number(value);
    if (!num || num <= 0) { toast(t('goals.toastValidNum')); return; }
    try {
      await api.addGoalEntry(goalKey, num);
      toast(t('goals.toastAdded', { value: num.toLocaleString(), unit: t(`units.${def.unit}`) || def.unit }));
      onClose();
    } catch (err) {
      toast(err?.message || 'Failed to save entry');
    }
  };

  return (
    <div className="goal-entry-form">
      <input
        type="number"
        className="finput"
        placeholder={goalT?.placeholder || def.placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        min="1"
        autoFocus
      />
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button type="button" className="btn-pri" style={{ flex: 1, padding: '8px 0', fontSize: 13 }} onClick={submit}>
          {t('goals.save')}
        </button>
        <button type="button" className="btn-ghost" style={{ flex: 1, padding: '8px 0', fontSize: 13 }} onClick={onClose}>
          {t('goals.cancel')}
        </button>
      </div>
    </div>
  );
}

function GoalCard({ goalKey }) {
  const { state } = useApp();
  const { t } = useLanguage();
  const def = GOAL_DEFS[goalKey];
  const goalT = t(`goalDefs.${goalKey}`);
  const total = state.goalTotals[goalKey] || 0;
  const pct = Math.min(100, Math.round((total / def.target) * 100));
  const ProgressComp = progressComponents[goalKey];
  const [showForm, setShowForm] = useState(false);

  const displayName = goalT?.name || def.name;
  const displayBadge = goalT?.badge || def.badge;
  const displayDeadline = goalT?.deadline || def.deadline;
  const localUnit = t(`units.${def.unit}`) || def.unit;

  return (
    <div className="goal-card">
      {displayBadge && (
        <div className={`badge ${def.badgeClass}`} style={{ marginBottom: 8 }}>
          {displayBadge}
        </div>
      )}
      <div className="goal-hdr">
        <div className="goal-name">{displayName}</div>
        <div className="goal-pct">{pct}%</div>
      </div>
      <div className="goal-dead">
        {displayDeadline?.startsWith('Deadline') || displayDeadline?.startsWith('Ends') || displayDeadline?.startsWith('Today') || displayDeadline?.startsWith('This') || displayDeadline?.startsWith('今') || displayDeadline?.startsWith('期限')
          ? displayDeadline
          : t('deadlinePrefix', { date: displayDeadline })}
      </div>
      <ProgressComp
        pct={pct}
        current={formatCurrent(total, localUnit)}
        target={t('goals.target', { target: def.target.toLocaleString(), unit: localUnit })}
      />
      {showForm ? (
        <GoalEntryForm goalKey={goalKey} onClose={() => setShowForm(false)} />
      ) : (
        <button
          type="button"
          className="goal-add-entry-btn"
          onClick={() => setShowForm(true)}
        >
          {t('goals.addEntry')}
        </button>
      )}
    </div>
  );
}

export default function Goals() {
  const { state, dispatch } = useApp();
  const { open: openCreateGoal } = useOverlay('createGoal');
  const toast = useToast();
  const { t } = useLanguage();

  const todayChallenge = state.todayChallenge;
  const challengeDate  = todayChallenge?.date;
  const today          = new Date().toDateString();

  const completeTodayChallenge = () => {
    if (!todayChallenge) return;
    dispatch({ type: 'SET_TODAY_CHALLENGE', payload: { ...todayChallenge, done: true } });
    toast(t('goals.toastComplete'));
  };

  return (
    <section className="page">
      <h1 className="pg-title">{t('goals.title')}</h1>
      <p className="pg-sub">{t('goals.subtitle')}</p>

      {todayChallenge && challengeDate === today && (
        <div className="goal-card-today">
          <div className="badge badge-today" style={{ marginBottom: 8 }}>
            {t('goals.challengeForToday')}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>
              {todayChallenge.emoji} {t(`challengeMeta.${todayChallenge.id}.title`) || todayChallenge.title}
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--primary)' }}>
              🍃 {todayChallenge.leaves}
            </div>
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted)', margin: '4px 0 10px' }}>
            {t(`challengeMeta.${todayChallenge.id}.desc`) || todayChallenge.desc}
          </div>
          <ChallengeIllus id={todayChallenge.id} done={todayChallenge.done} />
          <button
            type="button"
            className="today-complete-btn"
            onClick={completeTodayChallenge}
            disabled={todayChallenge.done}
          >
            {todayChallenge.done ? t('goals.completed') : t('goals.markComplete')}
          </button>
        </div>
      )}

      {Object.keys(GOAL_DEFS).map((key) => (
        <GoalCard key={key} goalKey={key} />
      ))}

      {state.customGoals?.map((g, i) => (
        <div key={i} className="goal-card">
          <div className="badge badge-green" style={{ marginBottom: 8 }}>
            {g.category?.toUpperCase() || 'GOAL'}
          </div>
          <div className="goal-hdr">
            <div className="goal-name">{g.name}</div>
            <div className="goal-pct">{g.progress ?? 0}%</div>
          </div>
          <div className="goal-dead">
            {g.deadline ? t('deadlinePrefix', { date: g.deadline }) : t('goals.noDeadline')}
            {g.target ? ` · ${g.target}` : ''}
          </div>
          <div className="prog-track">
            <div className="prog-fill" style={{ width: `${g.progress ?? 0}%` }} />
          </div>
          <div className="goal-meta">
            <span>{g.current || t('goals.justStarted')}</span>
            <span>{g.target || '—'}</span>
          </div>
        </div>
      ))}

      <button type="button" className="new-goal" onClick={openCreateGoal}>
        {t('goals.createNewGoal')}
      </button>
    </section>
  );
}
