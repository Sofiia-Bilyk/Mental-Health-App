import { useState, useEffect } from 'react';
import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';

export default function NotificationsOverlay() {
  const { isOpen, close } = useOverlay('notif');
  const toast = useToast();
  const { t } = useLanguage();

  const [enabled, setEnabled] = useState(true);
  const [morning, setMorning] = useState(true);
  const [lunch, setLunch] = useState(false);
  const [evening, setEvening] = useState(true);
  const [funFacts, setFunFacts] = useState(true);
  const [challenge, setChallenge] = useState(true);

  const { state, api } = useApp();
  const savedPrefs = state.notifPrefs;

  useEffect(() => {
    if (isOpen) {
      const prefs = savedPrefs || JSON.parse(localStorage.getItem('shiawase_notif') || 'null');
      if (prefs) {
        setEnabled(prefs.enabled); setMorning(prefs.morning); setLunch(prefs.lunch);
        setEvening(prefs.evening); setFunFacts(prefs.funFacts); setChallenge(prefs.challenge);
      }
    }
  }, [isOpen, savedPrefs]);

  const save = async () => {
    const prefs = { enabled, morning, lunch, evening, funFacts, challenge };
    if (api?.setNotifPrefs) await api.setNotifPrefs(prefs);
    else localStorage.setItem('shiawase_notif', JSON.stringify(prefs));
    close();
    const facts = t('funFacts');
    const fact = facts[Math.floor(Math.random() * facts.length)];
    setTimeout(() => toast(t('notif.toastSaved') + fact), 400);
  };

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)', marginBottom: 3 }}>{t('notif.title')}</h2>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 18 }}>{t('notif.subtitle')}</p>

        <div className="toggle-row">
          <div className="toggle-left"><div className="toggle-title">{t('notif.enableNotif')}</div><div className="toggle-sub">{t('notif.enableNotifSub')}</div></div>
          <label className="toggle-sw"><input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} /><span className="toggle-track" /></label>
        </div>
        <div className="toggle-row">
          <div className="toggle-left"><div className="toggle-title">{t('notif.morningCheckin')}</div><div className="toggle-sub">{t('notif.morningCheckinSub')}</div></div>
          <label className="toggle-sw"><input type="checkbox" checked={morning} onChange={(e) => setMorning(e.target.checked)} /><span className="toggle-track" /></label>
        </div>
        <div className="toggle-row">
          <div className="toggle-left"><div className="toggle-title">{t('notif.lunchtimeWellness')}</div><div className="toggle-sub">{t('notif.lunchtimeWellnessSub')}</div></div>
          <label className="toggle-sw"><input type="checkbox" checked={lunch} onChange={(e) => setLunch(e.target.checked)} /><span className="toggle-track" /></label>
        </div>
        <div className="toggle-row">
          <div className="toggle-left"><div className="toggle-title">{t('notif.eveningWinddown')}</div><div className="toggle-sub">{t('notif.eveningWinddownSub')}</div></div>
          <label className="toggle-sw"><input type="checkbox" checked={evening} onChange={(e) => setEvening(e.target.checked)} /><span className="toggle-track" /></label>
        </div>
        <div className="toggle-row">
          <div className="toggle-left"><div className="toggle-title">{t('notif.funFacts')}</div><div className="toggle-sub">{t('notif.funFactsSub')}</div></div>
          <label className="toggle-sw"><input type="checkbox" checked={funFacts} onChange={(e) => setFunFacts(e.target.checked)} /><span className="toggle-track" /></label>
        </div>
        <div className="toggle-row">
          <div className="toggle-left"><div className="toggle-title">{t('notif.challengeReminders')}</div><div className="toggle-sub">{t('notif.challengeRemindersSub')}</div></div>
          <label className="toggle-sw"><input type="checkbox" checked={challenge} onChange={(e) => setChallenge(e.target.checked)} /><span className="toggle-track" /></label>
        </div>

        <button type="button" className="btn-pri" style={{ marginTop: 20 }} onClick={save}>{t('notif.savePreferences')}</button>
        <button type="button" className="btn-ghost" style={{ marginTop: 9 }} onClick={close}>{t('notif.cancel')}</button>
      </div>
    </Overlay>
  );
}
