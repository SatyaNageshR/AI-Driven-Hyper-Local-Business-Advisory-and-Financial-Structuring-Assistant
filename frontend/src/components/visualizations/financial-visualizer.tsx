import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';

const FinancialVisualizer: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [financialData, setFinancialData] = useState<{
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string[];
      hoverBackgroundColor: string[];
    }[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  // Fetch financial data for visualization
  useEffect(() => {
    const loadFinancialData = async () => {
      if (!user?.business_profile_id) return;

      try {
        const data = await fetchFromBackend('/financial/calculate', 'POST', {
          business_profile_id: user.business_profile_id,
        });

        if (data.data) {
          const projectCost = data.data.project_cost || 0;
          const personalContribution = data.data.personal_contribution || 0;
          const fundingGap = data.data.funding_gap || 0;
          const emi = data.data.emi || 0;
          const netOperatingProfit = data.data.net_operating_profit || 0;
          const salesRevenue = data.data.sales_revenue || 0;
          const costOfGoods = data.data.cost_of_goods || 0;
          const operatingExpenses = data.data.operating_expenses || 0;

          setFinancialData({
            labels: [
              t('projectCost') || 'Project Cost',
              t('personalContribution') || 'Personal Contribution',
              t('fundingGap') || 'Funding Gap',
              t('emi') || 'EMI',
              t('netOperatingProfit') || 'Net Operating Profit',
              t('salesRevenue') || 'Sales Revenue',
            ],
            datasets: [
              {
                label: t('costBreakdown') || 'Cost Breakdown',
                data: [projectCost, personalContribution, fundingGap, emi, netOperatingProfit, salesRevenue],
                backgroundColor: ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'],
                hoverBackgroundColor: ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'],
              },
              {
                label: t('profitMetrics') || 'Profit Metrics',
                data: [netOperatingProfit, salesRevenue - costOfGoods, operatingExpenses],
                backgroundColor: ['#10B981', '#F59E0B', '#EF4444'],
                hoverBackgroundColor: ['#10B981', '#F59E0B', '#EF4444'],
              },
            ],
          });
        }

        setLoading(false);
      } catch (err) {
        setError('Error loading financial visualization data');
        setLoading(false);
      }
    };

    loadFinancialData();
  }, [user?.business_profile_id]);

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{t('financialVisualizations') || 'Financial Visualizations'}</h1>
        <p className="text-muted-foreground">{t('interactiveCharts') || 'Interactive financial charts based on your business data'}</p>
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

      {financialData && user?.business_profile_id && (
        <div className="grid grid-cols-1 gap-4">
          {financialData.datasets.map((dataset, datasetIndex) => (
            <Card key={datasetIndex} className="p-4">
              <h3 className="mb-3 text-sm">
                {dataset.label}
              </h3>
              {/* In a full implementation, would render chart using chart.js or similar */}
              <div className="h-64 bg-card border border-border rounded overflow-hidden">
                <p className="text-xs text-muted-foreground text-center py-8">
                  {t('chartPlaceholder') || 'Chart would be rendered here'}
                </p>
                <p className="text-caption text-muted-foreground">
                  {t('basedOnData') || 'Based on your financial data above'}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {!financialData && user?.business_profile_id && (
        <div className="alert alert-info">
          {t('noDataAvailable') || 'No financial data available. Calculate financial data first.'}
        </div>
      )}

      {!user?.business_profile_id && (
        <div className="alert alert-info">
          {t('completeOnboarding') || 'Complete onboarding to view visualizations'}
        </div>
      )}
    </div>
  );
};

export default FinancialVisualizer;
