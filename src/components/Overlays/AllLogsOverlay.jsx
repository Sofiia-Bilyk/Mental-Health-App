import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useLanguage } from '../../i18n/LanguageContext';

export default function AllLogsOverlay() {
  const { state } = useApp();
  const { isOpen, close } = useOverlay('allLogs');
  const { t } = useLanguage();
  const diary = state.diary || [];

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" style={{ maxHeight: '88vh', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <h2 style={{ fontSize: 19, fontWeight: 800, color: 'var(--text)', marginBottom: 3 }}>{t('allLogs.title')}</h2>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 14 }}>{t('allLogs.subtitle')}</p>
        <div>
          {diary.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--muted)', padding: '28px 0' }}>{t('allLogs.noEntries')}</p>
          ) : (
            diary.map((e, i) => (
              <div key={i} className="log-item">
                <div className="log-header">
                  <span className="log-mood">{e.mood.emoji} <strong style={{ fontSize: 14 }}>{e.mood.label}</strong></span>
                  <span className="log-date">{e.date}</span>
                </div>
                {e.note && <div className="log-note">&quot;{e.note}&quot;</div>}
                {e.wheel && <div className="log-has-wheel">{t('allLogs.emotionalMapIncluded')}</div>}
              </div>
            ))
          )}
        </div>
        <button type="button" className="btn-ghost" style={{ marginTop: 14, width: '100%' }} onClick={close}>{t('allLogs.close')}</button>
      </div>
    </Overlay>
  );
}
