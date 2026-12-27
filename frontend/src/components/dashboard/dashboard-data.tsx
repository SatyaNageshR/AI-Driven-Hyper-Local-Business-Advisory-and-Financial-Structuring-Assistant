import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';
import { useHotkeys } from '@/components/utils/hooks';
import { fetchFromBackend } from '@/services/api';

interface Scheme {
  id: number;
  name: string;
  implementing_agency: string;
  eligible_business_activities: string;
  financial_assistance_type: string;
  contribution_requirements: string;
  official_reference: string;
  official_website: string;
}

interface FinancialSummary {
  project_cost: number;
  personal_contribution: number;
  funding_gap: number;
  emi: number;
  net_profit: number;
}

const DashboardData: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [financialSummary, setFinancialSummary] = useState<FinancialSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  // Fetch schemes from backend
  useEffect(() => {
    const loadSchemes = async () => {
      try {
        const data = await fetchFromBackend('/schemes', 'GET');
        setSchemes(data.data || []);
        setLoading(false);
      } catch (err) {
        setError(t('errorLoadingSchemes') || 'Error loading schemes');
        setLoading(false);
      }
    };

    loadSchemes();
  }, [t]);

  // Fetch financial summary based on user's business profile
  useEffect(() => {
    const loadFinancialData = async () => {
      if (!user?.id) return;
      try {
        const data = await fetchFromBackend(`/financial/calculate`, 'POST', {
          business_profile_id: user.business_profile_id || 1
        });
        setFinancialSummary(data.data || null);
        setLoading(false);
      } catch (err) {
        setError(t('errorCalculating') || 'Error calculating financial data');
        setLoading(false);
      }
    };

    loadFinancialData();
  }, [user?.id, t]);

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{t('dashboard')}</h1>
        <p className="text-muted-foreground">{t('welcomeBack')}</p>
      </header>
      
      {error && (
        <div className="mb-4 p-3 rounded bg-error/10 text-error text-sm">
          {error}
        </div>
      )}
      
      {loading && (
        <div className="flex-1 items-center justify-center">
          <p>{t('loading') || 'Loading...'}</p>
        </div>
      )}
      
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Schemes Card */}
          <Card>
            <h3 className="mb-3">{t('governmentSchemes') || 'Government Schemes'}</h3>
            <p className="text-muted-foreground mb-3">
              {t('schemesAvailable') || '{count} schemes available for your business category'}
            </p>
            <ul className="space-y-2 text-sm">
              {schemes.slice(0, 3).map((scheme) => (
                <li key={scheme.id}>
                  <strong>{scheme.name}</strong> - {scheme.financial_assistance_type}
                </li>
              ))}
              {schemes.length > 3 && (
                <li>
                  <em>{t('andMore') || 'and more'}</em> {schemes.length - 3} {t('moreSchemes') || 'schemes'}
                </li>
              )}
            </ul>
            <Button
              variant="outline"
              onClick={() => window.location.href = '/schemes'}
              className="mt-2 w-full text-sm"
            >
              {t('viewAllSchemes') || 'View All Schemes'}
            </Button>
          </Card>
          
          {/* Financial Summary Card */}
          <Card>
            <h3 className="mb-3">{t('financialSummary') || 'Financial Summary'}</h3>
            {financialSummary ? (
              <div className="space-y-2 text-sm">
                <div>
                  <strong>{t('projectCost') || 'Project Cost'}</strong>
                  <span>₹{financialSummary.project_cost.toLocaleString()}</span>
                </div>
                <div>
                  <strong>{t('personalContribution') || 'Personal Contribution'}</strong>
                  <span>₹{financialSummary.personal_contribution.toLocaleString()}</span>
                </div>
                <div>
                  <strong>{t('fundingGap') || 'Funding Gap'}</strong>
                  <span>₹{financialSummary.funding_gap.toLocaleString()}</span>
                </div>
                <div>
                  <strong>{t('estimatedEMI') || 'Estimated EMI'}</strong>
                  <span>₹{financialSummary.emi.toLocaleString()}/month</span>
                </div>
                <div>
                  <strong>{t('netOperatingProfit') || 'Net Operating Profit'}</strong>
                  <span>₹{financialSummary.net_profit.toLocaleString()}/month</span>
                </div>
              </div>
            ) : (
              <p>{t('noFinancialData') || 'No financial data available. Complete onboarding to see financial summary.'}</p>
            )}
            {financialSummary && (
              <Button
                variant="outline"
                onClick={() => window.location.href = '/financial'}
                className="mt-2 w-full text-sm"
              >
                {t('editFinancial') || 'Edit Financial Details'}
              </Button>
            )}
          </Card>
          
          {/* Recommendations Card */}
          <Card>
            <h3 className="mb-3">{t('recommendations') || 'Business Recommendations'}</h3>
            <p className="text-muted-foreground mb-3">
              {t('getPersonalized') || 'Get personalized business recommendations based on your profile'}
            </p>
            <Button
              variant="outline"
              onClick={() => window.location.href = '/recommendations'}
              className="mt-2 w-full text-sm"
            >
              {t('getRecommendations') || 'Get Recommendations'}
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DashboardData;
