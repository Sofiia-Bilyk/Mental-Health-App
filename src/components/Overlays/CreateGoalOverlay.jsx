import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';

export default function CreateGoalOverlay() {
  const navigate = useNavigate();
  const { dispatch, api } = useApp();
  const { isOpen, close } = useOverlay('createGoal');
  const { open: openChallenge } = useOverlay('challenge');
  const toast = useToast();
  const { t } = useLanguage();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Movement');
  const [target, setTarget] = useState('');
  const [deadline, setDeadline] = useState('');

  const categories = t('createGoal.categories');

  const saveGoal = async () => {
    const trimmed = name.trim();
    if (!trimmed) { toast(t('createGoal.toastEnterName')); return; }
    const goal = { name: trimmed, category, target: target.trim(), deadline: deadline || null, progress: 0, current: 'Just started' };
    try {
      if (api?.addGoal) await api.addGoal(goal);
      else dispatch({ type: 'ADD_GOAL', payload: goal });
      close();
      navigate('/goals');
      toast(t('createGoal.toastCreated'));
      setName(''); setTarget(''); setDeadline('');
    } catch (err) { toast(err?.message || 'Failed to save'); }
  };

  const handleSeeChallenges = () => { close(); openChallenge(); };

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)', marginBottom: 3 }}>{t('createGoal.title')}</h2>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 16 }}>{t('createGoal.subtitle')}</p>
        <button type="button" className="btn-ghost" style={{ marginBottom: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }} onClick={handleSeeChallenges}>
          {t('createGoal.seeChallenges')}
        </button>
        <div className="fgroup">
          <label className="flabel">{t('createGoal.goalName')}</label>
          <input className="finput" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('createGoal.goalNamePlaceholder')} />
        </div>
        <div className="fgroup">
          <label className="flabel">{t('createGoal.category')}</label>
          <select className="fselect" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
        <div className="fgroup">
          <label className="flabel">{t('createGoal.target')}</label>
          <input className="finput" value={target} onChange={(e) => setTarget(e.target.value)} placeholder={t('createGoal.targetPlaceholder')} />
        </div>
        <div className="fgroup">
          <label className="flabel">{t('createGoal.deadline')}</label>
          <input className="finput" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
        </div>
        <button type="button" className="btn-pri" onClick={saveGoal}>{t('createGoal.saveGoal')}</button>
        <button type="button" className="btn-ghost" style={{ marginTop: 9 }} onClick={close}>{t('createGoal.cancel')}</button>
      </div>
    </Overlay>
  );
}
