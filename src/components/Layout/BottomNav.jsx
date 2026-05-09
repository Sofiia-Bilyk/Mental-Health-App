import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';

const navKeys = [
  { to: '/', key: 'home', icon: '🏠', end: true },
  { to: '/track', key: 'track', icon: '📊', end: false },
  { to: '/goals', key: 'goals', icon: '🎯', end: false },
  { to: '/activities', key: 'activities', icon: '🌿', end: false },
  { to: '/profile', key: 'profile', icon: '👤', end: false },
];

export default function BottomNav() {
  const { t } = useLanguage();

  return (
    <nav className="bottom-nav">
      {navKeys.map(({ to, key, icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
        >
          <span className="ni">{icon}</span>
          {t(`nav.${key}`)}
        </NavLink>
      ))}
    </nav>
  );
}
