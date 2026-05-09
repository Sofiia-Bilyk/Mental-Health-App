import Overlay from './Overlay';
import { useOverlay } from '../../hooks/useOverlay';
import { useLanguage } from '../../i18n/LanguageContext';

export default function MentalHealthOverlay() {
  const { isOpen, close } = useOverlay('mhInfo');
  const { t } = useLanguage();

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)', marginBottom: 3 }}>{t('mentalHealth.title')}</h2>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 18 }}>{t('mentalHealth.subtitle')}</p>

        <div className="mh-sos-banner">
          <h3>{t('mentalHealth.sosBanner')}</h3>
          <p>{t('mentalHealth.sosCall')}</p>
          <div className="mh-sos-num">{t('mentalHealth.sosNumbers')}</div>
          <p style={{ fontSize: 11, opacity: 0.8 }}>{t('mentalHealth.sosLabels')}</p>
        </div>

        <div className="mh-section">
          <div className="mh-section-title">{t('mentalHealth.crisisTitle')}</div>
          <div className="mh-card">
            <h4>{t('mentalHealth.inochiTitle')}</h4>
            <div className="mh-num">0120-783-556</div>
            <p>{t('mentalHealth.inochiDesc')}</p>
            <span className="mh-tag mh-tag-emergency">{t('mentalHealth.tagCrisis')}</span>
            <span className="mh-tag mh-tag-free" style={{ marginLeft: 4 }}>{t('mentalHealth.tagFree')}</span>
          </div>
          <div className="mh-card">
            <h4>{t('mentalHealth.yorisoiTitle')}</h4>
            <div className="mh-num">0120-279-338</div>
            <p>{t('mentalHealth.yorisoiDesc')}</p>
            <span className="mh-tag mh-tag-emergency">{t('mentalHealth.tagCrisis')}</span>
            <span className="mh-tag mh-tag-free" style={{ marginLeft: 4 }}>{t('mentalHealth.tagFree')}</span>
            <span className="mh-tag mh-tag-english" style={{ marginLeft: 4 }}>{t('mentalHealth.tagEnglish')}</span>
          </div>
        </div>

        <div className="mh-section">
          <div className="mh-section-title">{t('mentalHealth.counselingTitle')}</div>
          <div className="mh-card">
            <h4>{t('mentalHealth.kokoroTitle')}</h4>
            <div className="mh-num">0570-064-556</div>
            <p>{t('mentalHealth.kokoroDesc')}</p>
            <span className="mh-tag mh-tag-free">{t('mentalHealth.tagFree')}</span>
          </div>
          <div className="mh-card">
            <h4>{t('mentalHealth.tellTitle')}</h4>
            <div className="mh-num">03-5774-0992</div>
            <p>{t('mentalHealth.tellDesc')}</p>
            <span className="mh-tag mh-tag-english">{t('mentalHealth.tagEnglish')}</span>
          </div>
          <div className="mh-card">
            <h4>{t('mentalHealth.befriendersTitle')}</h4>
            <div className="mh-num">03-5774-0992</div>
            <p>{t('mentalHealth.befriendersDesc')}</p>
            <span className="mh-tag mh-tag-free">{t('mentalHealth.tagFree')}</span>
          </div>
        </div>

        <div className="mh-section">
          <div className="mh-section-title">{t('mentalHealth.onlineTitle')}</div>
          <div className="mh-card">
            <h4>{t('mentalHealth.eapTitle')}</h4>
            <p>{t('mentalHealth.eapDesc')}</p>
            <span className="mh-tag mh-tag-free">{t('mentalHealth.tagFree')}</span>
          </div>
          <div className="mh-card">
            <h4>{t('mentalHealth.ncnpTitle')}</h4>
            <div className="mh-num">042-341-2711</div>
            <p>{t('mentalHealth.ncnpDesc')}</p>
          </div>
          <div className="mh-card">
            <h4>{t('mentalHealth.jfapTitle')}</h4>
            <p>{t('mentalHealth.jfapDesc')}</p>
          </div>
        </div>

        <div style={{ background: 'var(--primary-lt)', borderRadius: 12, padding: 13, textAlign: 'center', marginBottom: 6 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--primary-dk)' }}>{t('mentalHealth.remember')}</div>
        </div>

        <p style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'center', lineHeight: 1.5, marginBottom: 14 }}>
          {t('mentalHealth.disclaimer')}
        </p>

        <button type="button" className="btn-ghost" style={{ marginTop: 10 }} onClick={close}>{t('mentalHealth.close')}</button>
      </div>
    </Overlay>
  );
}
