import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';
import { fetchFromBackend } from '@/services/api';

interface SwotAnalysis {
  strengths: string;
  weaknesses: string;
  opportunities: string;
  threats: string;
  data_quality: string;
}

interface MarketAnalysis {
  competitor_count: number;
  competition_assessment: string;
  market_opportunity: string;
  data_quality: string;
}

const AnalysisPanel: React.FC = () => {
  const { i18n } = useTranslation();
  
  // Pre-compute translated strings
  const strengths = t('strengths') || 'Strengths';
  const weaknesses = t('weaknesses') || 'Weaknesses';
  const opportunities = t('opportunities') || 'Opportunities';
  const threats = t('threats') || 'Threats';
  const dataQuality = t('dataQuality') || 'Data Quality';
  const competitionAssessment = t('competitionAssessment') || 'Competition Assessment';
  const marketOpportunity = t('marketOpportunity') || 'Market Opportunity';
  const competitorCount = t('competitorCount') || 'Competitor Count';
  const completeOnboarding = t('completeOnboarding') || 'Complete onboarding to view analysis';
  const loading = t('loading') || 'Loading...';
  const errorMsg = t('errorGeneratingAnalysis') || 'Error generating analysis';
  
  const { user } = useAuth();
  const [swot, setSwot] = useState<{ strengths: string; weaknesses: string; opportunities: string; threats: string; data_quality: string } | null>(null);
  const [market, setMarket] = useState<{ competitor_count: number; competition_assessment: string; market_opportunity: string; data_quality: string } | null>(null);
  const [loadingState, setLoadingState] = useState(true);
  const [errorState, setErrorState] = useState<string>('');

  // Fetch SWOT analysis
  useEffect(() => {
    const loadSwot = async () => {
      if (!user?.business_profile_id) return;
      try {
        const data = await fetchFromBackend('/analysis/swot', 'POST', {
          profile_id: user.business_profile_id,
        });
        setSwot(data.data || null);
        setLoadingState(false);
      } catch (err) {
        setErrorState(errorMsg);
        setLoadingState(false);
      }
    };

    loadSwot();
  }, [user?.business_profile_id]);

  // Fetch market analysis
  useEffect(() => {
    const loadMarket = async () => {
      if (!user?.business_profile_id) return;
      try {
        const data = await fetchFromBackend('/analysis/market', 'POST', {
          profile_id: user.business_profile_id,
        });
        setMarket(data.data || null);
        setLoadingState(false);
      } catch (err) {
        setErrorState(errorMsg);
        setLoadingState(false);
      }
    };

    loadMarket();
  }, [user?.business_profile_id]);

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{t('analysis') || 'Analysis'}</h1>
        <p className="text-muted-foreground">{t('swotAndMarketAnalysis') || 'SWOT and market analysis based on your business profile'}</p>
      </header>
      
      {errorMsg && (
        <div className="mb-4 p-3 rounded bg-error/10 text-error text-sm">
          {errorMsg}
        </div>
      )}
      
      {loadingState && (
        <div className="flex-1 items-center justify-center">
          <p>{loading}</p>
        </div>
      )}
      
      {!loadingState && !errorState && user?.business_profile_id && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {swot && (
            <Card>
              <h3 className="mb-3">{strengths}</h3>
              <p>{swot.strengths}</p>
              <p><strong>{weaknesses}:</strong> {swot.weaknesses}</p>
              <p><strong>{opportunities}:</strong> {swot.opportunities}</p>
              <p><strong>{threats}:</strong> {swot.threats}</p>
              <p className="text-caption text-muted-foreground">{dataQuality}: {t(swot.data_quality || 'Low') || 'Low'}</p>
            </Card>
          )}
          
          {market && (
            <Card>
              <h3 className="mb-3">{marketOpportunity}</h3>
              <p><strong>{competitorCount}:</strong> {market.competitor_count}</p>
              <p><strong>{competitionAssessment}:</strong> {t(market.competition_assessment || 'Unknown') || 'Unknown'}</p>
              <p><strong>{marketOpportunity}:</strong> {market.market_opportunity}</p>
              <p className="text-caption text-muted-foreground">{dataQuality}: {t(market.data_quality || 'Low') || 'Low'}</p>
            </Card>
          )}
        </div>
      )}
      
      {!user?.business_profile_id && (
        <div className="alert alert-info">
          {completeOnboarding}
        </div>
      )}
    </div>
  );
};

export default AnalysisPanel;
