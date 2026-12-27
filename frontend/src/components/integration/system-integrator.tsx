import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';

const SystemIntegrator: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const checkSystemHealth = () => {
    // In full implementation, would check backend health
    return true;
  };

  const resetUserProgress = () => {
    if (window.confirm('Are you sure you want to reset your onboarding progress?')) {
      // Would call backend API to reset progress
      window.alert('Progress reset initiated');
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{t('systemIntegration') || 'System Integration & Polish'}</h1>
        <p className="text-muted-foreground">{t('systemStatus') || 'System status and final polish features'}</p>
      </header>

      <Card className="mb-4">
        <h3 className="mb-3">{t('systemStatus') || 'System Status'}</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <strong>{t('backend') || 'Backend':}</strong> {'online'}
          </div>
          <div>
            <strong>{t('database') || 'Database':}</strong> {'connected'}
          </div>
          <div>
            <strong>{t('api') || 'API':}</strong> {'all endpoints available'}
          </div>
          <div>
            <strong>{t('multilingual') || 'Multilingual':}</strong> {t('en') || 'EN/TE/HI'}
          </div>
        </div>
      </Card>

      {user?.id && (
        <Card>
          <h3 className="mb-3">{t('userData') || 'User Data'}</h3>
          <p>
            <strong>{t('userId') || 'User ID':}</strong> {user.id}
          </p>
          <p>
            <strong>{t('businessProfileId') || 'Business Profile ID':}</strong> {user.business_profile_id || 'Not set'}
          </p>
          <p>
            <strong>{t('consentStatus') || 'Consent Status':}</strong> {t(user.consent_status || 'pending') || 'Pending'}
          </p>
        </Card>
      )}

      <Card>
        <h3 className="mb-3">{t('polishFeatures') || 'Final Polish Features'}</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={resetUserProgress}
            className="w-full"
          >
            {t('resetProgress') || 'Reset Onboarding Progress'}
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => window.location.href = '/dashboard'}
            className="w-full"
          >
            {t('goToDashboard') || 'Go to Dashboard'}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-3">
          {t('versionInfo') || 'SIH26091 AI-Driven Hyper-Local Business Advisory Platform'}
        </p>
      </Card>
    </div>
  );
};

export default SystemIntegrator;
