import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useBackground } from '../../hooks/useBackground';
import { useLanguage } from '../../i18n/LanguageContext';

const parseEventDate = (dateStr) => {
  if (!dateStr) return { mo: '—', dy: '—' };
  const m = String(dateStr).match(/^([A-Za-z]+)\s+(\d+)/);
  if (m) {
    const mo = m[1].substring(0, 3).toUpperCase();
    return { mo, dy: m[2] };
  }
  return { mo: '—', dy: '—' };
};

export default function Home() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const { events } = useAdmin();
  const { open: openMood } = useOverlay('mood');
  const { open: openEvent } = useOverlay('event');
  const { t } = useLanguage();
  useBackground();

  const registeredIds = state.registeredEventIds || [];
  const eventCards = Object.entries(events).map(([id, ev]) => {
    const { mo, dy } = parseEventDate(ev?.date);
    return { id, mo, dy, title: ev?.title, location: ev?.location, registered: registeredIds.includes(id) };
  });

  const handleOpenEvent = (id) => {
    dispatch({ type: 'SET_CURRENT_EVENT', payload: id });
    openEvent();
  };

  const pd = state.profileData;
  const nameHint = pd?.nickname?.trim() || pd?.name?.split(' ')[0] || 'Alex';
  const timeKey = state.bgPrefs.time === 'auto'
    ? (() => {
        const h = new Date().getHours();
        if (h >= 5 && h < 8) return 'dawn';
        if (h >= 8 && h < 12) return 'morning';
        if (h >= 12 && h < 17) return 'afternoon';
        if (h >= 17 && h < 20) return 'evening';
        return 'night';
      })()
    : state.bgPrefs.time;
  const m = t(`home.timeMessages.${timeKey}`) || t('home.timeMessages.morning');

  return (
    <section className="page">
      <p className="greet-line">{t('home.welcomeBack')}</p>
      <h1 className="greet-name">{pd?.nickname?.trim() || pd?.name || 'Alex Rivera'}</h1>

      <div className="kawaii-card" onClick={openMood} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && openMood()}>
        <svg className="kawaii-svg" viewBox="0 0 72 80" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="36" cy="9" rx="24" ry="9" fill="#388e3c" />
          <ellipse cx="36" cy="7" rx="19" ry="5.5" fill="#4caf50" />
          <path d="M36 7 Q44 0 52 7" fill="#2e7d32" />
          <line x1="36" y1="7" x2="36" y2="2" stroke="#1b5e20" strokeWidth="2" />
          <circle cx="36" cy="31" r="20" fill="#c8e6c9" />
          <circle cx="29" cy="28" r="3.5" fill="#1b5e20" />
          <circle cx="43" cy="28" r="3.5" fill="#1b5e20" />
          <circle cx="30.2" cy="26.8" r="1.3" fill="white" />
          <circle cx="44.2" cy="26.8" r="1.3" fill="white" />
          <circle cx="22" cy="33" r="5" fill="#f48fb1" opacity=".38" />
          <circle cx="50" cy="33" r="5" fill="#f48fb1" opacity=".38" />
          <path d="M28 36 Q36 42 44 36" stroke="#1b5e20" strokeWidth="2" fill="none" strokeLinecap="round" />
          <ellipse cx="36" cy="62" rx="18" ry="15" fill="#a5d6a7" />
          <ellipse cx="14" cy="60" rx="9" ry="5" fill="#a5d6a7" transform="rotate(25 14 60)" />
          <ellipse className="wave-arm" cx="58" cy="55" rx="9" ry="5" fill="#a5d6a7" transform="rotate(-35 58 55)" />
        </svg>
        <div className="kawaii-msg">
          <h3>{m.msg.replace('!', `, ${nameHint}!`)}</h3>
          <p>{m.sub}</p>
          <p className="kawaii-tap">{t('home.tapMood')}</p>
        </div>
      </div>

      <p className="sec-label">{t('home.upcomingEvents')}</p>
      {eventCards.map((ev) => (
        <div
          key={ev.id}
          className="event-card"
          onClick={() => handleOpenEvent(ev.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleOpenEvent(ev.id)}
        >
          <div className="ev-date">
            <div className="mo">{ev.mo}</div>
            <div className="dy">{ev.dy}</div>
          </div>
          <div className="ev-info">
            <h4>{ev.title}</h4>
            <p>{ev.location}</p>
            {ev.registered && <span className="ev-registered-tag">{t('home.registered')}</span>}
          </div>
        </div>
      ))}

      <p className="sec-label">{t('home.recommendedForYou')}</p>
      <div className="rec-card">
        <h3>{t('home.timeToMove')}</h3>
        <p>{t('home.timeToMoveDesc')}</p>
        <button type="button" className="rec-btn" onClick={() => navigate('/activities')}>
          {t('home.exploreActivities')}
        </button>
      </div>
    </section>
  );
}
