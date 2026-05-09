import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { AdminProvider } from './context/AdminContext';
import { ToastProvider } from './context/ToastContext';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import Layout from './components/Layout/Layout';
import InitEffects from './components/InitEffects';
import Overlays from './components/Overlays';
import Login from './pages/Auth/Login';
import Home from './pages/Home/Home';
import Track from './pages/Track/Track';
import Goals from './pages/Goals/Goals';
import Activities from './pages/Activities/Activities';
import Profile from './pages/Profile/Profile';
import Admin from './pages/Profile/Admin';

function AuthGate({ children }) {
  const { session, loading } = useAuth();
  const { t } = useLanguage();
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'var(--bg)' }}>
        <div style={{ fontSize: 24 }}>{t('layout.loading')}</div>
      </div>
    );
  }
  if (!session) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }
  return children;
}

function App() {
  return (
    <LanguageProvider>
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <AuthGate>
            <AppProvider>
              <AdminProvider>
                <InitEffects />
                <Routes>
                  <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="track" element={<Track />} />
                    <Route path="goals" element={<Goals />} />
                    <Route path="activities" element={<Activities />} />
                    <Route path="profile" element={<Outlet />}>
                      <Route index element={<Profile />} />
                      <Route path="admin" element={<Admin />} />
                    </Route>
                  </Route>
                </Routes>
                <Overlays />
              </AdminProvider>
            </AppProvider>
          </AuthGate>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
