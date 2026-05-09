import { useState, useEffect } from 'react';
import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useLeaves } from '../../hooks/useLeaves';
import { useOverlay } from '../../hooks/useOverlay';
import { useLanguage } from '../../i18n/LanguageContext';

export default function ExerciseOverlay() {
  const { state } = useApp();
  const { addLeaves } = useLeaves();
  const { isOpen, close } = useOverlay('exercise');
  const { t } = useLanguage();

  const [started, setStarted] = useState(false);
  const ex = state.currentEx;

  useEffect(() => {
    if (isOpen) setStarted(false);
  }, [isOpen, ex?.id]);

  const completeEx = () => {
    if (!ex) return;
    if (!started) { setStarted(true); } else { addLeaves(ex.leaves); close(); }
  };

  if (!ex) return null;

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <div className="ex-head">
          <span className="ei">{ex.icon}</span>
          <div>
            <h2>{ex.title}</h2>
            <p>{ex.sub}</p>
          </div>
        </div>
        <p className="ex-desc">{ex.full}</p>
        <p className="sec-label" style={{ marginTop: 0 }}>{t('exerciseOv.steps')}</p>
        <ul className="steps-list">
          {ex.steps.map((s, i) => (
            <li key={i}>
              <div className="step-num">{i + 1}</div>
              {s}
            </li>
          ))}
        </ul>
        <div className="earn-row">
          <span>{t('exerciseOv.completeToEarn')}</span>
          <span>🍃 {ex.leaves}</span>
        </div>
        <button
          type="button"
          className="btn-pri"
          id="exStartBtn"
          onClick={completeEx}
          style={started ? { background: '#e53935' } : {}}
        >
          {started ? t('exerciseOv.endExercise') : t('exerciseOv.startExercise')}
        </button>
      </div>
    </Overlay>
  );
}
