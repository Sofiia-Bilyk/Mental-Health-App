import { useState, useEffect } from 'react';
import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';

export default function EditProfileOverlay() {
  const { state, dispatch, api } = useApp();
  const { isOpen, close } = useOverlay('editProfile');
  const toast = useToast();
  const { t } = useLanguage();

  const pd = state.profileData;
  const [name, setName] = useState(pd?.name || '');
  const [nickname, setNickname] = useState(pd?.nickname || '');
  const [dept, setDept] = useState(pd?.dept || '');
  const [email, setEmail] = useState(pd?.email || '');
  const [role, setRole] = useState(pd?.role || '');

  useEffect(() => {
    if (isOpen && pd) {
      setName(pd.name); setNickname(pd.nickname || ''); setDept(pd.dept || '');
      setEmail(pd.email || ''); setRole(pd.role || '');
    }
  }, [isOpen, pd]);

  const saveProfile = async () => {
    const trimmed = name.trim();
    if (!trimmed) { toast(t('editProfile.toastEnterName')); return; }
    const updated = { name: trimmed, nickname: nickname.trim(), dept: dept.trim(), email: email.trim(), role: role.trim() };
    try {
      if (api?.updateProfile) await api.updateProfile(updated);
      else dispatch({ type: 'SET_PROFILE', payload: { ...updated, isAdmin: pd?.isAdmin } });
      toast(updated.nickname ? t('editProfile.toastUpdatedNick', { nickname: updated.nickname }) : t('editProfile.toastUpdated'));
      close();
    } catch (err) { toast(err?.message || 'Failed to save'); }
  };

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)', marginBottom: 3 }}>{t('editProfile.title')}</h2>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 18 }}>{t('editProfile.subtitle')}</p>
        <div className="fgroup">
          <label className="flabel">{t('editProfile.fullName')}</label>
          <input className="finput" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('editProfile.fullNamePlaceholder')} />
        </div>
        <div className="fgroup">
          <label className="flabel">
            {t('editProfile.nickname')}{' '}
            <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0, fontSize: 11, color: 'var(--muted)' }}>
              {t('editProfile.nicknameHint')}
            </span>
          </label>
          <input className="finput" value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder={t('editProfile.nicknamePlaceholder')} />
        </div>
        <div className="fgroup">
          <label className="flabel">{t('editProfile.department')}</label>
          <input className="finput" value={dept} onChange={(e) => setDept(e.target.value)} placeholder={t('editProfile.deptPlaceholder')} />
        </div>
        <div className="fgroup">
          <label className="flabel">{t('editProfile.email')}</label>
          <input className="finput" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('editProfile.emailPlaceholder')} />
        </div>
        <div className="fgroup">
          <label className="flabel">{t('editProfile.role')}</label>
          <input className="finput" value={role} onChange={(e) => setRole(e.target.value)} placeholder={t('editProfile.rolePlaceholder')} />
        </div>
        <button type="button" className="btn-pri" onClick={saveProfile}>{t('editProfile.saveChanges')}</button>
        <button type="button" className="btn-ghost" style={{ marginTop: 9 }} onClick={close}>{t('editProfile.cancel')}</button>
      </div>
    </Overlay>
  );
}
