import { useNavigate } from 'react-router-dom';
import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useLanguage } from '../../i18n/LanguageContext';

export default function EventOverlay() {
  const navigate = useNavigate();
  const { state } = useApp();
  const { events, getJoinedCount } = useAdmin();
  const { isOpen, close } = useOverlay('event');
  const { open: openReg } = useOverlay('reg');
  const { t } = useLanguage();

  const eventId = state.currentEventId;
  const ev = eventId ? events[eventId] : null;
  const regCount = ev ? getJoinedCount(eventId) : 0;
  const joinedCount = regCount > 0 ? regCount : (ev?.joined ?? 0);

  const handleRegister = () => { close(); openReg(); };

  if (!ev) return null;

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <div className="ev-detail-badge">
          <span className={`badge badge-blue`}>{ev.badge}</span>
        </div>
        <div className="ev-detail-title">{ev.title}</div>
        <div className="ev-detail-desc">{ev.desc}</div>
        <div>
          <div className="ev-meta-row">📅 {ev.date}</div>
          <div className="ev-meta-row">📍 {ev.location}</div>
        </div>
        <div className="ev-joined">
          👥 <span>{joinedCount}</span> {t('event.colleaguesJoined')}
        </div>
        <button type="button" className="btn-pri" onClick={handleRegister}>
          {t('event.registerNow')}
        </button>
        <button type="button" className="btn-ghost" style={{ marginTop: 9 }} onClick={close}>
          {t('event.close')}
        </button>
      </div>
    </Overlay>
  );
}
