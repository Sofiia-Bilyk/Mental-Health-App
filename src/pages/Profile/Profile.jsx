import { useNavigate } from 'react-router-dom';
import { useLeaves } from '../../hooks/useLeaves';
import { useOverlay } from '../../hooks/useOverlay';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';

export default function Profile() {
  const navigate = useNavigate();
  const { leaves } = useLeaves();
  const { state } = useApp();
  const { signOut } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const { open: openPlantation } = useOverlay('plantation');
  const { open: openBgSettings } = useOverlay('bgSettings');
  const { open: openNotif } = useOverlay('notif');
  const { open: openPrivacy } = useOverlay('privacy');
  const { open: openEditProfile } = useOverlay('editProfile');
  const { open: openMhInfo } = useOverlay('mhInfo');

  const pd = state.profileData;
  const displayName = pd?.nickname?.trim() || pd?.name || 'Alex Rivera';
  const deptRaw = pd?.dept || 'Product Development';
  const dept = t(`deptLabels.${deptRaw}`) || deptRaw;

  return (
    <section className="page">
      <div className="profile-top">
        <div className="avatar">🧑</div>
        <div className="profile-name">{displayName}</div>
        <div className="profile-dept">{dept}</div>
        <button type="button" className="edit-btn" onClick={openEditProfile}>
          {t('profile.editProfile')}
        </button>
      </div>

      <div className="card" style={{ textAlign: 'center', padding: 18 }}>
        <div style={{ fontSize: 30, marginBottom: 4 }}>🍃</div>
        <div style={{ fontSize: 30, fontWeight: 800, color: 'var(--primary)' }}>{leaves}</div>
        <div style={{ fontSize: 13, color: 'var(--text2)' }}>
          {t('profile.leavesCollected')} ·{' '}
          <span
            style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}
            onClick={openPlantation}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && openPlantation()}
          >
            {t('profile.viewPlantation')}
          </span>
        </div>
      </div>

      <div className="divider" />

      {/* Language Switcher */}
      <div className="set-item" style={{ cursor: 'default' }}>
        <div className="set-icon">🌐</div>
        <div className="set-lbl">{t('profile.language')}</div>
        <div className="lang-switcher">
          <button
            type="button"
            className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
            onClick={() => setLang('en')}
          >
            EN
          </button>
          <button
            type="button"
            className={`lang-btn ${lang === 'ja' ? 'active' : ''}`}
            onClick={() => setLang('ja')}
          >
            日本語
          </button>
        </div>
      </div>

      {state.profileData?.isAdmin && (
        <div
          className="set-item"
          onClick={() => navigate('/profile/admin')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && navigate('/profile/admin')}
        >
          <div className="set-icon">⚙️</div>
          <div className="set-lbl">{t('profile.controlMode')}</div>
          <div className="set-arr">›</div>
        </div>
      )}

      <div className="set-item" onClick={openBgSettings} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && openBgSettings()}>
        <div className="set-icon">🎨</div>
        <div className="set-lbl">{t('profile.background')}</div>
        <div className="set-arr">›</div>
      </div>
      <div className="set-item" onClick={openNotif} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && openNotif()}>
        <div className="set-icon">🔔</div>
        <div className="set-lbl">{t('profile.notifications')}</div>
        <div className="set-arr">›</div>
      </div>
      <div className="set-item" onClick={openPrivacy} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && openPrivacy()}>
        <div className="set-icon">🔒</div>
        <div className="set-lbl">{t('profile.privacySettings')}</div>
        <div className="set-arr">›</div>
      </div>
      <div className="set-item">
        <div className="set-icon">🔗</div>
        <div className="set-lbl">{t('profile.connectedApps')}</div>
        <div className="set-arr">›</div>
      </div>

      <div className="divider" />

      <p className="sec-label" style={{ marginTop: 0 }}>
        {t('profile.mentalHealthSupport')}
      </p>
      <div
        className="set-item"
        onClick={openMhInfo}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && openMhInfo()}
      >
        <div className="set-icon">🆘</div>
        <div style={{ flex: 1 }}>
          <div className="set-lbl">{t('profile.resourcesSupport')}</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{t('profile.hotlinesDesc')}</div>
        </div>
        <div className="set-arr">›</div>
      </div>

      <div className="divider" />
      <div className="logout" onClick={signOut} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && signOut()}>
        {t('profile.logOut')}
      </div>
    </section>
  );
}
