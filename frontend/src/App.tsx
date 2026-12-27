import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthProvider, useAuth } from '@/components/auth/auth-context';
import AppLayout from '@/layout/AppLayout';
import OnboardingForm from '@/components/onboarding/onboarding-form';
import Dashboard from '@/components/dashboard/dashboard';
import LoginPage from '@/components/auth/LoginPage';
import RegisterPage from '@/components/auth/RegisterPage';

const AppRoutes: React.FC = () => {
  const { t } = useTranslation();
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>{t('loading') || 'Loading...'}</p>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/onboarding" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/onboarding" element={<OnboardingForm />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/schemes" element={<div>{t('schemesPage') || 'Schemes information will appear here.'}</div>} />
          <Route path="/analysis" element={<div>{t('analysisPage') || 'Market analysis will appear here.'}</div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};

const App: React.FC = () => (
  <AuthProvider>
    <AppRoutes />
  </AuthProvider>
);

export default App;
