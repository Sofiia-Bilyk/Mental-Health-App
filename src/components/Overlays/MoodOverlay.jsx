import { useState } from 'react';
import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';

export default function MoodOverlay() {
  const { state, dispatch, api } = useApp();
  const { isOpen, close } = useOverlay('mood');
  const { open: openEmotionMap } = useOverlay('emotionMap');
  const toast = useToast();
  const { t } = useLanguage();

  const [note, setNote] = useState('');
  const moodOpts = t('mood.moodOpts');

  const handleOpenEmotionMap = () => {
    dispatch({ type: 'INIT_WHEEL_VALUES', payload: state.currentWheelValues });
    close();
    openEmotionMap();
  };

  const saveMood = async () => {
    const picked = state.pickedMoodEmoji;
    if (!picked) {
      toast(t('mood.toastPick'));
      return;
    }
    const wheelData = state.currentWheelValues;
    const entry = {
      ts: Date.now(),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      mood: { ...picked },
      note: note.trim(),
      wheel: wheelData,
    };
    try {
      if (api?.addMoodEntry) await api.addMoodEntry(entry);
      else {
        const diary = JSON.parse(localStorage.getItem('shiawase_diary') || '[]');
        diary.unshift(entry);
        localStorage.setItem('shiawase_diary', JSON.stringify(diary));
        dispatch({ type: 'ADD_DIARY_ENTRY', payload: entry });
      }
      toast(t('mood.toastLogged', { emoji: picked.emoji }));
      setNote('');
      dispatch({ type: 'CLEAR_MOOD' });
      close();
      window.dispatchEvent(new CustomEvent('refreshTrackWheel'));
    } catch (err) {
      toast(err?.message || 'Failed to save');
    }
  };

  const pickMood = (emoji, label) => {
    dispatch({ type: 'PICK_MOOD', payload: { emoji, label } });
  };

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <div style={{ textAlign: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 34 }}>🌸</div>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)' }}>{t('mood.title')}</h2>
          <p style={{ fontSize: 13, color: 'var(--text2)', marginTop: 3 }}>{t('mood.subtitle')}</p>
        </div>
        <div className="mood-grid">
          {moodOpts.map(({ emoji, label }) => (
            <div
              key={emoji}
              className={`mood-opt ${state.pickedMoodEmoji?.emoji === emoji ? 'picked' : ''}`}
              onClick={() => pickMood(emoji, label)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && pickMood(emoji, label)}
            >
              <span className="me">{emoji}</span>
              <span className="ml">{label}</span>
            </div>
          ))}
        </div>
        <button type="button" className="btn-ghost" style={{ width: '100%', marginBottom: 10 }} onClick={handleOpenEmotionMap}>
          {t('mood.emotionalMap')}
        </button>
        <div className="fgroup">
          <label className="flabel">{t('mood.tellMore')}</label>
          <textarea className="ftextarea" value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('mood.placeholder')} />
        </div>
        <button type="button" className="btn-pri" onClick={saveMood}>
          {t('mood.addToDiary')}
        </button>
      </div>
    </Overlay>
  );
}
