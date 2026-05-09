import { useNavigate } from 'react-router-dom';
import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';
import { useLeaves } from '../../hooks/useLeaves';
import { useOverlay } from '../../hooks/useOverlay';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';

export default function ChallengeOverlay() {
  const navigate = useNavigate();
  const { state, dispatch, api } = useApp();
  const { challenges } = useAdmin();
  const { addLeaves } = useLeaves();
  const { isOpen, close } = useOverlay('challenge');
  const toast = useToast();
  const { t } = useLanguage();

  const pickedId = state.pickedChallenge;
  const pickedLeaves = state.pickedChallengeLeaves;

  const challengeList = Object.entries(challenges).map(([id, meta]) => ({ id, pts: meta?.leaves ?? 10 }));

  const pickChallenge = (id, pts) => {
    dispatch({ type: 'PICK_CHALLENGE', payload: { id, leaves: pts } });
  };

  const acceptChallenge = async () => {
    if (!pickedId) {
      toast(t('challenge.toastPick'));
      return;
    }
    const meta = challenges[pickedId];
    const record = { ...meta, id: pickedId, date: new Date().toDateString(), done: false };
    try {
      if (api?.setTodayChallenge) await api.setTodayChallenge(record);
      else dispatch({ type: 'SET_TODAY_CHALLENGE', payload: record });
      addLeaves(pickedLeaves, false);
      close();
      navigate('/');
      toast(t('challenge.toastAccepted', { leaves: pickedLeaves }));
      dispatch({ type: 'CLEAR_CHALLENGE' });
    } catch (err) {
      toast(err?.message || 'Failed to save');
    }
  };

  const challengeSubs = t('challenge.subs');

  return (
    <Overlay open={isOpen} onClose={close} centered>
      <div className="sheet sheet-c" onClick={(e) => e.stopPropagation()}>
        <div className="ch-intro">
          <div className="ci-emoji">🌿</div>
          <h2>{t('challenge.title')}</h2>
          <p>{t('challenge.subtitle')}</p>
        </div>
        <div className="login-bonus">{t('challenge.loginBonus')}</div>

        {challengeList.map(({ id, pts }) => {
          const meta = challenges[id];
          const sub = challengeSubs[id] || '';
          return (
            <div
              key={id}
              className={`ch-card ${pickedId === id ? 'picked' : ''}`}
              onClick={() => pickChallenge(id, pts)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && pickChallenge(id, pts)}
            >
              <span className="ch-emoji">{meta.emoji}</span>
              <div className="ch-info">
                <h4>{t(`challengeMeta.${id}.title`) || meta.title}</h4>
                <p>{sub}</p>
              </div>
              <span className="ch-leaves">🍃 {pts}</span>
            </div>
          );
        })}

        <button type="button" className="btn-pri" style={{ marginTop: 16 }} onClick={acceptChallenge}>
          {t('challenge.acceptChallenge')}
        </button>
        <button type="button" className="btn-ghost" style={{ marginTop: 9 }} onClick={close}>
          {t('challenge.maybeLater')}
        </button>
      </div>
    </Overlay>
  );
}
