import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button, Input } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';
import { fetchFromBackend } from '@/services/api';

interface FinancialPlan {
  project_cost: number;
  personal_contribution: number;
  funding_gap: number;
  emi: number;
  net_operating_profit: number;
  sales_revenue: number;
  cost_of_goods: number;
  operating_expenses: number;
  tenure_months: number;
  interest_rate: number;
}

const FinancialPlanner: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [plan, setPlan] = useState<FinancialPlan | null>(null);
  const [inputs, setInputs] = useState<{
    availableInvestment: number;
    personalContribution: number;
    workingCapital: number;
    businessDuration: number;
  }>({
    availableInvestment: 0,
    personalContribution: 0,
    workingCapital: 0,
    businessDuration: 3,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Pre-compute translated strings
  const availableInvestmentLabel = t('availableInvestment') || 'Available Investment (₹)';
  const personalContributionLabel = t('personalContribution') || 'Personal Contribution (₹)';
  const workingCapitalLabel = t('workingCapital') || 'Working Capital (₹)';
  const businessDurationLabel = t('businessDuration') || 'Business Duration (months)';
  const planYourFinances = t('planYourBusinessFinances') || 'Plan your business finances';
  const financialSummary = t('financialSummary') || 'Financial Summary';
  const backToDashboard = t('backToDashboard') || 'Back to Dashboard';
  const calculate = t('calculate') || 'Calculate';
  const calculating = t('calculating') || 'Calculating...';

  // Calculate financial plan
  const calculatePlan = async () => {
    if (!user?.business_profile_id) return;

    setLoading(true);
    setError('');

    try {
      const data = await fetchFromBackend('/financial/calculate', 'POST', {
        business_profile_id: user.business_profile_id,
        available_investment: inputs.availableInvestment,
        personal_contribution: inputs.personalContribution,
        working_capital: inputs.workingCapital,
        business_duration: inputs.businessDuration,
      });

      setPlan(data.data || null);
      setLoading(false);
    } catch (err: any) {
      setError('Error calculating financial plan');
      setLoading(false);
    }
  };

  // Load existing plan if user has one
  useEffect(() => {
    const loadPlan = async () => {
      if (!user?.business_profile_id) return;
      try {
        const data = await fetchFromBackend('/financial/calculate', 'POST', {
          business_profile_id: user.business_profile_id,
        });
        setPlan(data.data || null);
        if (data.data) {
          setInputs({
            availableInvestment: data.data.project_cost || 0,
            personalContribution: data.data.personal_contribution || 0,
            workingCapital: (data.data.operating_expenses || 0) * 0.3,
            businessDuration: (data.data.tenure_months || 12),
          });
        }
      } catch (err) {
        // Ignore errors on load
      }
    };

    loadPlan();
  }, [user?.business_profile_id]);

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{financialSummary}</h1>
        <p className="text-muted-foreground">{planYourFinances}</p>
      </header>
      
      {error && (
        <div className="mb-4 p-3 rounded bg-error/10 text-error text-sm">
          {error}
        </div>
      )}
      
      {plan && (
        <Card>
          <h3 className="mb-3">Financial Summary</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <strong>Project Cost:</strong> ₹{plan.project_cost.toLocaleString()}
            </div>
            <div>
              <strong>Personal Contribution:</strong> ₹{plan.personal_contribution.toLocaleString()}
            </div>
            <div>
              <strong>Funding Gap:</strong> ₹{plan.funding_gap.toLocaleString()}
            </div>
            <div>
              <strong>Estimated EMI:</strong> ₹{plan.emi.toLocaleString()}/month
            </div>
            <div>
              <strong>Net Operating Profit:</strong> ₹{plan.net_operating_profit.toLocaleString()}/month
            </div>
            <div>
              <strong>Sales Revenue:</strong> ₹{plan.sales_revenue.toLocaleString()}/month
            </div>
            <div>
              <strong>Cost of Goods:</strong> ₹{plan.cost_of_goods.toLocaleString()}/month
            </div>
            <div>
              <strong>Operating Expenses:</strong> ₹{plan.operating_expenses.toLocaleString()}/month
            </div>
          </div>
        </Card>
      )}
      
      {!plan && (
        <Card>
          <h3 className="mb-3">Plan Your Finances</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Input
                type="number"
                placeholder={availableInvestmentLabel}
                value={inputs.availableInvestment}
                onChange={(e) => 
                  setInputs(prev => ({ ...prev, availableInvestment: parseFloat(e.target.value) || 0 }))}
                className="mb-3"
                required
              />
              <p className="text-xs text-muted-foreground">Amount needed for setting up the business</p>
            </div>
            
            <div>
              <Input
                type="number"
                placeholder={personalContributionLabel}
                value={inputs.personalContribution}
                onChange={(e) => 
                  setInputs(prev => ({ ...prev, personalContribution: parseFloat(e.target.value) || 0 }))}
                className="mb-3"
                required
              />
              <p className="text-xs text-muted-foreground">Your own investment in the business</p>
            </div>
            
            <div>
              <Input
                type="number"
                placeholder={workingCapitalLabel}
                value={inputs.workingCapital}
                onChange={(e) => 
                  setInputs(prev => ({ ...prev, workingCapital: parseFloat(e.target.value) || 0 }))}
                className="mb-3"
              />
              <p className="text-xs text-muted-foreground">Funds for monthly operations</p>
            </div>
            
            <div>
              <Input
                type="number"
                placeholder={businessDurationLabel}
                value={inputs.businessDuration}
                onChange={(e) => 
                  setInputs(prev => ({ ...prev, businessDuration: parseInt(e.target.value) || 3 }))}
                className="mb-3"
                min={1}
              />
              <p className="text-xs text-muted-forecast">Expected duration of business in months</p>
            </div>
          </div>
        </Card>
      )}
      
      {plan && (
        <div className="mt-6">
          <Button 
            variant="primary" 
            onClick={() => window.location.href = '/dashboard'}
          >
            {backToDashboard}
          </Button>
          <Button 
            variant="outline" 
            onClick={calculatePlan}
            disabled={loading}
          >
            {loading ? calculating : calculate}
          </Button>
        </div>
      )}
    </div>
  );
};

export default FinancialPlanner;
