import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import OnboardingForm from '@/components/onboarding/onboarding-form';
import Dashboard from '@/components/dashboard/dashboard';
import { useRef } from 'react';

// Import UI components
import '@/components/ui/button';
import '@/components/ui/input';
import '@/components/ui/card';
import LanguageSwitcher from '@/components/language/language-switcher';

const App: React.FC = () => {
  const { t } = useTranslation();
  
  // Check for saved onboarding progress
  useEffect(() => {
    const checkProgress = () => {
      const saved = localStorage.getItem('onboarding_progress');
      if (saved) {
        const progress = JSON.parse(saved);
        // If progress exists and is not complete, could resume here
        // For now, just log it
        // console.log('Resuming from step:', progress.currentStep);
      }
    };
    checkProgress();
  }, []);

  return (
    <Router>
      <div className="min-h-screen">
        <LanguageSwitcher />
        
        <nav className="mb-4">
          <Link to="/onboarding" className="mr-4">{t('onboarding') || 'Onboarding'}</Link>
          <Link to="/dashboard" className="mr-4">{t('dashboard') || 'Dashboard'}</Link>
          <Link to="/schemes" className="mr-4">{t('schemes') || 'Schemes'}</Link>
          <Link to="/analysis" className="mr-4">{t('analysis') || 'Analysis'}</Link>
        </nav>
        
        <Routes>
          <Route path="/onboarding" element={<OnboardingForm />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/schemes" element={<div>{t('schemesPage') || 'Schemes Page'}</div>} />
          <Route path="/analysis" element={<div>{t('analysisPage') || 'Analysis Page'}</div>} />
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
