import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Overlay from './Overlay';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useAdmin } from '../../context/AdminContext';
import { useLeaves } from '../../hooks/useLeaves';
import { useOverlay } from '../../hooks/useOverlay';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';
import * as db from '../../lib/supabaseService';

export default function RegOverlay() {
  const navigate = useNavigate();
  const { state, dispatch, api, userId } = useApp();
  const { profile, user } = useAuth();
  const { events } = useAdmin();
  const { addLeaves } = useLeaves();
  const { isOpen, close } = useOverlay('reg');
  const toast = useToast();
  const { t } = useLanguage();

  const eventId = state.currentEventId;
  const ev = eventId ? events[eventId] : null;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dept, setDept] = useState('Product Development');

  useEffect(() => {
    if (isOpen) {
      setName(profile?.name || user?.email?.split('@')[0] || '');
      setEmail(profile?.email || user?.email || '');
      setDept(profile?.dept || 'Product Development');
    }
  }, [isOpen, profile, user]);
  const [attendance, setAttendance] = useState('In Person');

  const departments = t('reg.departments');
  const attendanceOpts = t('reg.attendanceOpts');

  const confirmReg = async () => {
    if (!eventId) return;
    try {
      if (userId) {
        await db.addEventRegistration(userId, { eventId, name: name.trim(), email: email.trim(), dept, attendance });
      }
      dispatch({ type: 'ADD_REGISTERED_EVENT', payload: eventId });
      addLeaves(50);
      close();
      navigate('/');
      toast(t('reg.toastSuccess'));
    } catch (err) { toast(err?.message || 'Failed to register'); }
  };

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)', marginBottom: 3 }}>
          {t('reg.titlePrefix')} {ev?.title || 'Event'}
        </h2>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 18 }}>{t('reg.subtitle')}</p>
        <div className="fgroup">
          <label className="flabel">{t('reg.fullName')}</label>
          <input className="finput" type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="fgroup">
          <label className="flabel">{t('reg.email')}</label>
          <input className="finput" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="fgroup">
          <label className="flabel">{t('reg.department')}</label>
          <select className="fselect" value={dept} onChange={(e) => setDept(e.target.value)}>
            {departments.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
        </div>
        <div className="fgroup">
          <label className="flabel">{t('reg.attendance')}</label>
          <select className="fselect" value={attendance} onChange={(e) => setAttendance(e.target.value)}>
            {attendanceOpts.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
          </select>
        </div>
        <button type="button" className="btn-pri" onClick={confirmReg}>{t('reg.confirmReg')}</button>
        <button type="button" className="btn-ghost" style={{ marginTop: 9 }} onClick={close}>{t('reg.cancel')}</button>
      </div>
    </Overlay>
  );
}
