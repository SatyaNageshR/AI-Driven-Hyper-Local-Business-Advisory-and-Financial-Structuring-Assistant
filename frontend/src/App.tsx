import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useTranslation, I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import { AuthProvider, useAuth } from '@/components/auth/auth-context';
import AppLayout from '@/layout/AppLayout';
import OnboardingForm from '@/components/onboarding/onboarding-form';
import Dashboard from '@/components/dashboard/dashboard';
import LoginPage from '@/components/auth/LoginPage';
import RegisterPage from '@/components/auth/RegisterPage';

const App: React.FC = () => {
  const { t } = useTranslation();
  const { isAuthenticated, login, logout } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for saved onboarding progress
    const checkAuth = () => {
      const progress = localStorage.getItem('onboarding_progress');
      if (progress) {
        login(JSON.parse(progress));
      }
      setLoading(false);
    };

    checkAuth();
  }, [login]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>{t('loading') || 'Loading...'}</p>
      </div>
    );
  }

  return (
    <Router>
      <I18nextProvider i18n={i18n}>
        <AuthProvider>
          {isAuthenticated ? (
            <AppLayout>
              <Routes>
                <Route path="/onboarding" element={<OnboardingForm />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/schemes" element={<div>{t('schemesPage') || 'Schemes Page'}</div>} />
                <Route path="/analysis" element={<div>{t('analysisPage') || 'Analysis Page'}</div>} />
                <Route path="/" element={<Dashboard />} />
              </Routes>
            </AppLayout>
          ) : (
            <div className="min-h-screen">
              <LanguageSwitcher />
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/onboarding" element={<OnboardingForm />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/schemes" element={<div>{t('schemesPage') || 'Schemes Page'}</div>} />
                <Route path="/analysis" element={<div>{t('analysisPage') || 'Analysis Page'}</div>} />
                <Route path="/" element={<Dashboard />} />
              </Routes>
            </div>
          )}
        </AuthProvider>
      </I18nextProvider>
    </Router>
  );
};

export default App;
