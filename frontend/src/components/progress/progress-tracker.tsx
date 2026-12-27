import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button, Progress } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';
import { fetchFromBackend } from '@/services/api';

const ProgressTracker: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [progress, setProgress] = useState<{
    currentStep: number;
    completedSteps: number[];
    lastSaved: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  // Fetch progress from backend
  useEffect(() => {
    const loadProgress = async () => {
      if (!user?.id) return;
      try {
        const data = await fetchFromBackend(`/user/progress/${user.id}`, 'GET');
        setProgress(data.data || null);
        setLoading(false);
      } catch (err) {
        setError('Error loading progress');
        setLoading(false);
      }
    };

    loadProgress();
  }, [user?.id]);

  // Save progress to backend
  const saveProgress = async (step: number, formData: any) => {
    if (!user?.id) return;

    setLoading(true);
    setError('');

    try {
      await fetchFromBackend(`/user/progress/${user.id}`, 'POST', {
        current_step: step,
        completed_data: formData,
      });
      setLoading(false);
    } catch (err: any) {
      setError('Error saving progress');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{t('progress') || 'Progress Tracker'}</h1>
        <p className="text-muted-foreground">{t('onboardingProgress') || 'Track your onboarding progress'}</p>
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
      
      {progress && (
        <Card>
          <h3 className="mb-3">{t('progressSummary') || 'Progress Summary'}</h3>
          <Progress value={progress.currentStep} aria-label="onboarding progress" />
          <p className="text-sm text-muted-foreground">
            {t('step') || 'Step':} {progress.currentStep} {t('of') || 'of'} {t('totalSteps') || '4'}
          </p>
          <p className="text-sm text-muted-foreground">
            {t('lastSaved') || 'Last saved':} {progress.lastSaved ? new Date(progress.lastSaved).toLocaleDateString() : 'Not saved yet'}
          </p>
          {progress.completedSteps && progress.completedSteps.length > 0 && (
            <p className="text-sm text-muted-foreground">
              {t('completedSteps') || 'Completed steps':} {progress.completedSteps.length}
            </p>
          )}
          <Button
            variant="primary"
            onClick={() => window.location.href = '/onboarding'}
            className="mt-3 w-full"
          >
            {t('resumeOnboarding') || 'Resume Onboarding'}
          </Button>
        </Card>
      )}
      
      {!progress && user?.id && (
        <div className="alert alert-info">
          {t('noProgress') || 'No progress found. Start onboarding to track progress.'}
        </div>
      )}
      
      {!user?.id && (
        <div className="alert alert-info">
          {t('loginFirst') || 'Login first to track progress'}
        </div>
      )}
    </div>
  );
};

export default ProgressTracker;
