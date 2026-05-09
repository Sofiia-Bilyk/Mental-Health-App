import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';

export default function Login() {
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();
  const toast = useToast();
  const { t, lang, setLang } = useLanguage();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast(t('login.toastEmailPass'));
      return;
    }
    if (password.length < 6) {
      toast(t('login.toastMinChars'));
      return;
    }
    setLoading(true);
    try {
      if (mode === 'signup') {
        await signUp(email.trim(), password, { name: name.trim() || email.split('@')[0] });
        toast(t('login.toastCreated'));
        setMode('signin');
      } else {
        await signIn(email.trim(), password);
        toast(t('login.toastWelcome'));
        navigate('/', { replace: true });
      }
    } catch (err) {
      toast(err?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page" style={{ maxWidth: 400, margin: '0 auto', paddingTop: 48 }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🌿</div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text)' }}>{t('login.title')}</h1>
        <p style={{ fontSize: 14, color: 'var(--text2)' }}>{t('login.subtitle')}</p>
        <div className="lang-switcher" style={{ justifyContent: 'center', marginTop: 12 }}>
          <button type="button" className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
          <button type="button" className={`lang-btn ${lang === 'ja' ? 'active' : ''}`} onClick={() => setLang('ja')}>日本語</button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card" style={{ padding: 20 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
          {mode === 'signin' ? t('login.signIn') : t('login.createAccount')}
        </h2>

        {mode === 'signup' && (
          <div className="fgroup">
            <label className="flabel">{t('login.fullName')}</label>
            <input
              className="finput"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('login.namePlaceholder')}
            />
          </div>
        )}

        <div className="fgroup">
          <label className="flabel">{t('login.email')}</label>
          <input
            className="finput"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('login.emailPlaceholder')}
            required
          />
        </div>

        <div className="fgroup">
          <label className="flabel">{t('login.password')}</label>
          <input
            className="finput"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t('login.passwordPlaceholder')}
            required
            minLength={6}
          />
        </div>

        <button type="submit" className="btn-pri" style={{ width: '100%' }} disabled={loading}>
          {loading ? t('login.pleaseWait') : mode === 'signin' ? t('login.signIn') : t('login.signUp')}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: 'var(--text2)' }}>
        {mode === 'signin' ? (
          <>
            {t('login.noAccount')}{' '}
            <button
              type="button"
              className="btn-ghost"
              style={{ padding: 0, fontSize: 'inherit' }}
              onClick={() => setMode('signup')}
            >
              {t('login.signUpLink')}
            </button>
          </>
        ) : (
          <>
            {t('login.haveAccount')}{' '}
            <button
              type="button"
              className="btn-ghost"
              style={{ padding: 0, fontSize: 'inherit' }}
              onClick={() => setMode('signin')}
            >
              {t('login.signInLink')}
            </button>
          </>
        )}
      </p>
    </section>
  );
}
