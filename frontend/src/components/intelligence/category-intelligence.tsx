import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';
import { fetchFromBackend } from '@/services/api';

interface BusinessCategory {
  id: number;
  name: string;
  description: string;
  typical_activities: string;
  eligibility_criteria: string;
  average_investment: number;
  common_schemes: string[];
}

const CategoryIntelligence: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [categories, setCategories] = useState<BusinessCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  // Fetch business categories from backend
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchFromBackend('/intelligence/categories', 'GET');
        setCategories(data.data || []);
        setLoading(false);
      } catch (err) {
        setError('Error loading business categories');
        setLoading(false);
      }
    };

    loadCategories();
  }, [t]);

  // Filter schemes by selected category
  const filteredSchemes = user?.business_profile_id
    ? categories.filter(c => c.name === selectedCategory || !selectedCategory)
    : [];

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{t('businessCategoryIntelligence') || 'Business Category Intelligence'}</h1>
        <p className="text-muted-foreground">{t('identifyYourCategory') || 'Identify your business category to get tailored scheme recommendations'}</p>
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

      {!loading && !error && user?.business_profile_id && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Card
              key={cat.id}
              className="p-4 hover:bg-card/5 transition-colors cursor-pointer"
              onClick={() => setSelectedCategory(cat.name)}
            >
              <h3 className="font-medium text-sm mb-2">{cat.name}</h3>
              <p className="text-caption text-muted-foreground line-clamp-2">
                {cat.description}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {t('typicalActivities') || 'Typical Activities':} {cat.typical_activities}
              </p>
              <p className="text-xs text-primary mt-2">
                {t('avgInvestment') || 'Avg Investment':} ₹{cat.average_investment.toLocaleString()}
              </p>
            </Card>
          ))}
        </div>

        {selectedCategory && (
          <Card className="mt-6 p-4">
            <h3 className="mb-3">{t('categoryDetails') || 'Category Details'}</h3>
            <p>
              <strong>{t('description') || 'Description':}</strong> {selectedCategory}
            </p>
            <p>
              <strong>{t('eligibilityCriteria') || 'Eligibility Criteria':}</strong> {categories.find(c => c.name === selectedCategory)?.eligibility_criteria || ''}
            </p>
            <p>
              <strong>{t('commonSchemes') || 'Common Schemes':}</strong> {categories.find(c => c.name === selectedCategory)?.common_schemes?.join(', ') || ''}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedCategory('')}
            >
              {t('changeCategory') || 'Change Category'}
            </Button>
          </Card>
        )}

        {!selectedCategory && user?.business_profile_id && (
          <div className="mt-6 text-center py-8 text-muted-foreground">
            {t('selectCategory') || 'Select a business category to view details'}
          </div>
        )}
      )}

      {!user?.business_profile_id && (
        <div className="alert alert-info">
          {t('completeOnboarding') || 'Complete onboarding to view category intelligence'}
        </div>
      )}
    </div>
  );
};

export default CategoryIntelligence;
