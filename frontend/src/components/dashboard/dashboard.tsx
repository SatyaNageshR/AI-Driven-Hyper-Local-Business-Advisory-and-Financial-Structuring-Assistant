import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Button } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';

const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{t('dashboard')}</h1>
        <p className="text-muted-foreground">{t('welcomeBack')}</p>
      </header>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Business Profile Card */}
        <Card>
          <h3 className="mb-3">{t('businessProfile')}</h3>
          <p className="text-muted-foreground">{t('profileNotSet')}</p>
          <Button 
            variant="outline" 
            onClick={() => window.location.href = '/onboarding'}
          >
            {t('editProfile') || 'Edit Profile'}
          </Button>
        </Card>
        
        {/* Financial Planning Card */}
        <Card>
          <h3 className="mb-3">{t('financialPlanning')}</h3>
          <p className="text-muted-foreground">{t('noFinancialData')}</p>
          <Button 
            variant="outline" 
            onClick={() => window.location.href = '/financial'}
          >
            {t('setFinancialGoals') || 'Set Financial Goals'}
          </Button>
        </Card>
        
        {/* Recommendations Card */}
        <Card>
          <h3 className="mb-3">{t('recommendations')}</h3>
          <p className="text-muted-foreground">{t('noRecommendations')}</p>
          <Button 
            variant="outline" 
            onClick={() => window.location.href = '/recommendations'}
          >
            {t('getRecommendations') || 'Get Recommendations'}
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
