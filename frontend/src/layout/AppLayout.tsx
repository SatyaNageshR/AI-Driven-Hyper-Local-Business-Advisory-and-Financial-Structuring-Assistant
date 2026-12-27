import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import LanguageSwitcher from '@/components/language/language-switcher';
import { Outlet, Link } from 'react-router-dom';

const AppLayout: React.FC = () => {
  const { t } = useTranslation();
  const { isAuthenticated, logout } = useAuth();
  
  return (
    <div className="min-h-screen bg-background">
      <nav className="navbar bg-card border-b border-input px-4 py-3">
        <div className="flex items-center justify-between w-full">
          <Link to="/" className="text-lg font-bold">
            {t('appName') || 'AI Business Advisor'}
          </Link>
          
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="hidden sm:inline-block mr-2">
                  {t('dashboard') || 'Dashboard'}
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="hidden sm:inline-flex"
                >
                  {t('logout') || 'Logout'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.location.href = '/onboarding'}
                >
                  {t('editProfile') || 'Edit Profile'}
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" className="hidden sm:inline-block mr-2">
                  {t('login') || 'Login'}
                </Link>
                <Link to="/register" className="hidden sm:inline-block">
                  {t('register') || 'Register'}
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
      
      <main className="p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
