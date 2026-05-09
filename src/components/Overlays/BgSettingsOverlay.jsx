import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';

export default function BgSettingsOverlay() {
  const { state, dispatch, api } = useApp();
  const { isOpen, close } = useOverlay('bgSettings');
  const toast = useToast();
  const { t } = useLanguage();

  const { time, season } = state.bgPrefs;
  const timeOpts = t('bg.timeOpts');
  const seasonOpts = t('bg.seasonOpts');

  const pickTime = (val) => {
    const prefs = { ...state.bgPrefs, time: val };
    dispatch({ type: 'SET_BG_PREFS', payload: prefs });
    api?.setBgPrefs?.(prefs);
  };
  const pickSeason = (val) => {
    const prefs = { ...state.bgPrefs, season: val };
    dispatch({ type: 'SET_BG_PREFS', payload: prefs });
    api?.setBgPrefs?.(prefs);
  };
  const resetDefault = () => {
    const prefs = { time: 'auto', season: 'auto' };
    dispatch({ type: 'SET_BG_PREFS', payload: prefs });
    api?.setBgPrefs?.(prefs);
    toast(t('bg.toastReset'));
  };

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)', marginBottom: 3 }}>{t('bg.title')}</h2>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 4 }}>{t('bg.subtitle')}</p>
        <div className="bg-group-label">{t('bg.brightness')}</div>
        <div className="bg-pill-row">
          {timeOpts.map((o) => (
            <div key={o.val} className={`bg-pill ${time === o.val ? 'on' : ''}`} onClick={() => pickTime(o.val)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && pickTime(o.val)}>
              {o.label}
            </div>
          ))}
        </div>
        <div className="bg-group-label">{t('bg.season')}</div>
        <div className="bg-pill-row">
          {seasonOpts.map((o) => (
            <div key={o.val} className={`bg-pill ${season === o.val ? 'on' : ''}`} onClick={() => pickSeason(o.val)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && pickSeason(o.val)}>
              {o.label}
            </div>
          ))}
        </div>
        <button type="button" className="bg-reset-btn" onClick={resetDefault}>{t('bg.resetDefault')}</button>
        <button type="button" className="btn-pri" style={{ marginTop: 10 }} onClick={close}>{t('bg.done')}</button>
      </div>
    </Overlay>
  );
}
