import { useRef, useEffect } from 'react';
import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useToast } from '../../context/ToastContext';
import { EM_EMOTIONS } from '../../data';
import { drawWheelSVG } from '../../utils/emotionWheel';
import { useLanguage } from '../../i18n/LanguageContext';

export default function EmotionMapOverlay() {
  const svgRef = useRef(null);
  const { state, dispatch, api } = useApp();
  const { isOpen, close } = useOverlay('emotionMap');
  const { open: openMood } = useOverlay('mood');
  const toast = useToast();
  const { t } = useLanguage();

  const wheelValues = state.currentWheelValues;

  const handleSegmentClick = (segIdx, score) => {
    const key = EM_EMOTIONS[segIdx].key;
    dispatch({ type: 'UPDATE_WHEEL_VALUE', payload: { key, score } });
  };

  const emotionLabels = t('emotions');

  useEffect(() => {
    if (isOpen && svgRef.current) drawWheelSVG(svgRef.current, wheelValues, true, handleSegmentClick, emotionLabels);
  }, [isOpen, wheelValues, emotionLabels]);

  const saveEmotionMap = async () => {
    const wheelData = { ...wheelValues };
    const picked = state.pickedMoodEmoji;
    if (picked) {
      const entry = {
        ts: Date.now(),
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        mood: { ...picked }, note: '', wheel: wheelData,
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
        dispatch({ type: 'CLEAR_MOOD' });
        close();
        window.dispatchEvent(new CustomEvent('refreshTrackWheel'));
      } catch (err) { toast(err?.message || 'Failed to save'); }
    } else {
      close(); openMood();
      dispatch({ type: 'SET_WHEEL_VALUES', payload: wheelData });
      toast(t('emotionMap.toastGreatMap'));
    }
  };

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" style={{ maxHeight: '92vh', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <div style={{ textAlign: 'center', marginBottom: 10 }}>
          <h2 style={{ fontSize: 19, fontWeight: 800, color: 'var(--text)' }}>{t('emotionMap.title')}</h2>
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>{t('emotionMap.subtitle')}</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <svg ref={svgRef} viewBox="0 0 460 460" style={{ width: 'min(320px, 100%)', height: 'auto', display: 'block' }} />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', margin: '10px 0 4px' }}>
          {EM_EMOTIONS.map((em) => {
            const v = wheelValues[em.key] ?? 5;
            return (
              <span key={em.key} style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 12, background: 'var(--bg)', borderRadius: 8, padding: '3px 8px', margin: 2, fontWeight: 600 }}>
                {em.emoji} <strong>{v}</strong>
              </span>
            );
          })}
        </div>
        <button type="button" className="btn-pri" style={{ marginTop: 8 }} onClick={saveEmotionMap}>{t('emotionMap.saveAddDiary')}</button>
        <button type="button" className="btn-ghost" style={{ marginTop: 8 }} onClick={close}>{t('emotionMap.cancel')}</button>
      </div>
    </Overlay>
  );
}
