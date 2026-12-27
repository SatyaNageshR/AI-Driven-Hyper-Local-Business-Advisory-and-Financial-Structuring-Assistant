import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';

const ReportGenerator: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  
  const generateReport = () => {
    // In a full implementation, this would generate and download a PDF/JSON report
    window.alert('Report generation feature - PDF/JSON export would be implemented here');
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{t('reporting') || 'Reporting & Export'}</h1>
        <p className="text-muted-foreground">{t('generateReports') || 'Generate and export reports of your business data'}</p>
      </header>
      
      <Card>
        <h3 className="mb-3">{t('reportTypes') || 'Report Types'}</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => generateReport()}
            className="w-full"
          >
            {t('pdfReport') || 'PDF Report'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => generateReport()}
            className="w-full"
          >
            {t('jsonReport') || 'JSON Report'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {}}
            className="w-full"
          >
            {t('summaryReport') || 'Summary Report'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {}}
            className="w-full"
          >
            {t('exportData') || 'Export All Data'}
          </Button>
        </div>
      </Card>
      
      <Card>
        <h3 className="mb-3">{t('reportContents') || 'Report Contents'}</h3>
        <ul className="space-y-2 text-sm">
          <li>
            <strong>{t('userProfile') || 'User Profile':}</strong> Complete profile information
          </li>
          <li>
            <strong>{t('businessProfile') || 'Business Profile':}</strong> Business details and category
          </li>
          <li>
            <strong>{t('financialSummary') || 'Financial Summary':}</strong> Costs, contributions, and ROI
          </li>
          <li>
            <strong>{t('recommendations') || 'Recommendations':}</strong> Business recommendations with analysis
          </li>
          <li>
            <strong>{t('schemes') || 'Schemes':}</strong> Matched government schemes and eligibility
          </li>
          <li>
            <strong>{t('swotAnalysis') || 'SWOT Analysis':}</strong> Strengths, weaknesses, opportunities, threats
          </li>
          <li>
            <strong>{t('marketAnalysis') || 'Market Analysis':}</strong> Competitor analysis and market data
          </li>
        </ul>
        <p className="text-xs text-muted-foreground mt-3">
          {t('reportsGenerated') || 'Reports are generated based on your complete onboarding data and stored preferences.'}
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          {t('reportsForPersonalUse') || 'Reports are for personal planning and decision-making only.'}
        </p>
      </Card>
    </div>
  );
};

export default ReportGenerator;
