import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';
import { fetchFromBackend } from '@/services/api';

interface Recommendation {
  id: number;
  recommended_business: string;
  suitability_explanation: string;
  assessment_factors: string;
  data_quality: string;
  limitations: string;
}

const RecommendationEnhancer: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  // Fetch enhanced recommendations from backend
  useEffect(() => {
    const loadRecommendations = async () => {
      if (!user?.business_profile_id) return;

      try {
        const data = await fetchFromBackend('/recommendation/generate', 'POST', {
          business_profile_id: user.business_profile_id,
        });

        if (data.data) {
          setRecommendations(data.data instanceof Array ? data.data : [data.data]);
        }

        setLoading(false);
      } catch (err) {
        setError('Error generating enhanced recommendations');
        setLoading(false);
      }
    };

    loadRecommendations();
  }, [user?.business_profile_id]);

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{t('enhancedRecommendations') || 'Enhanced Recommendations'}</h1>
        <p className="text-muted-foreground">{t('personalizedBusinessRecommendations') || 'Personalized business recommendations based on your profile data'}</p>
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

      {recommendations.length > 0 && user?.business_profile_id && (
        <div className="grid grid-cols-1 gap-4">
          {recommendations.map((rec, idx) => (
            <Card key={rec.id} className="p-4 hover:bg-card/5 transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-sm">{rec.recommended_business || t('businessAssessment') || 'Business Assessment'}</h3>
                  <p className="text-caption text-muted-foreground line-clamp-2">
                    {t('suitability') || 'Suitability':} {rec.suitability_explanation || ''}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-caption text-muted-foreground">
                    {t('dataQuality') || 'Data Quality':} {t(rec.data_quality || 'Low') || 'Low'}
                  </span>
                  {rec.limitations && (
                    <p className="text-caption text-error mt-1">
                      {t('limitations') || 'Limitations':} {rec.limitations}
                    </p>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {t('assessmentBasedOn') || 'Assessment based on':} {rec.assessment_factors || ''}
              </p>
            </Card>
          ))
        </div>
      )}

      {recommendations.length === 0 && user?.business_profile_id && (
        <div className="alert alert-info">
          {t('generatingRecommendations') || 'Generating personalized recommendations...'}
        </div>
      )}

      {!recommendations.length > 0 && !error && user?.business_profile_id && (
        <div className="text-center py-8 text-muted-foreground">
          {t('noRecommendations') || 'No recommendations available at this time. Complete onboarding for better results.'}
        </div>
      )}

      {!user?.business_profile_id && (
        <div className="alert alert-info">
          {t('completeOnboarding') || 'Complete onboarding to view recommendations'}
        </div>
      )}
    </div>
  );
};

export default RecommendationEnhancer;
