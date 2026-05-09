import { useState, useEffect } from 'react';
import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';

export default function PrivacyOverlay() {
  const { isOpen, close } = useOverlay('privacy');
  const toast = useToast();
  const { t } = useLanguage();

  const [anon, setAnon] = useState(false);
  const [teamData, setTeamData] = useState(true);
  const [diaryPrivate, setDiaryPrivate] = useState(true);
  const [shareCompany, setShareCompany] = useState(false);

  const { state, api } = useApp();
  const savedPrefs = state.privacyPrefs;

  useEffect(() => {
    if (isOpen) {
      const prefs = savedPrefs || JSON.parse(localStorage.getItem('shiawase_privacy') || 'null');
      if (prefs) {
        setAnon(prefs.anon); setTeamData(prefs.teamData);
        setDiaryPrivate(prefs.diaryPrivate); setShareCompany(prefs.shareCompany);
      }
    }
  }, [isOpen, savedPrefs]);

  const save = async () => {
    const prefs = { anon, teamData, diaryPrivate, shareCompany };
    if (api?.setPrivacyPrefs) await api.setPrivacyPrefs(prefs);
    else localStorage.setItem('shiawase_privacy', JSON.stringify(prefs));
    close();
    toast(t('privacy.toastSaved'));
  };

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)', marginBottom: 3 }}>{t('privacy.title')}</h2>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 18 }}>{t('privacy.subtitle')}</p>

        <div className="toggle-row">
          <div className="toggle-left"><div className="toggle-title">{t('privacy.anonMode')}</div><div className="toggle-sub">{t('privacy.anonModeSub')}</div></div>
          <label className="toggle-sw"><input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} /><span className="toggle-track" /></label>
        </div>
        <div className="toggle-row">
          <div className="toggle-left"><div className="toggle-title">{t('privacy.teamData')}</div><div className="toggle-sub">{t('privacy.teamDataSub')}</div></div>
          <label className="toggle-sw"><input type="checkbox" checked={teamData} onChange={(e) => setTeamData(e.target.checked)} /><span className="toggle-track" /></label>
        </div>
        <div className="toggle-row">
          <div className="toggle-left"><div className="toggle-title">{t('privacy.diaryVisibility')}</div><div className="toggle-sub">{t('privacy.diaryVisibilitySub')}</div></div>
          <label className="toggle-sw"><input type="checkbox" checked={diaryPrivate} onChange={(e) => setDiaryPrivate(e.target.checked)} /><span className="toggle-track" /></label>
        </div>

        <div style={{ margin: '18px 0 6px', background: 'var(--bg)', borderRadius: 13, padding: 15, border: '1.5px solid var(--border)' }}>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 13, cursor: 'pointer' }}>
            <input type="checkbox" checked={shareCompany} onChange={(e) => setShareCompany(e.target.checked)} style={{ width: 18, height: 18, marginTop: 2, accentColor: 'var(--primary)', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>{t('privacy.shareCompany')}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 3, lineHeight: 1.5 }}>{t('privacy.shareCompanySub')}</div>
            </div>
          </label>
        </div>

        <div style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'center', marginTop: 8 }}>{t('privacy.dataSecure')}</div>

        <button type="button" className="btn-pri" style={{ marginTop: 20 }} onClick={save}>{t('privacy.saveSettings')}</button>
        <button type="button" className="btn-ghost" style={{ marginTop: 9 }} onClick={close}>{t('privacy.cancel')}</button>
      </div>
    </Overlay>
  );
}
