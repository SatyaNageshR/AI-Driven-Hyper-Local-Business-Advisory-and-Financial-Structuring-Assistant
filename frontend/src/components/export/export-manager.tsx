import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/auth/auth-context';
import { Card, Button } from '@/components/ui';
import LanguageSwitcher from '@/components/language/language-switcher';

const ExportManager: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  // Pre-compute translated strings
  const dataExport = t('dataExport') || 'Data Export & Reporting';
  const exportBusinessData = t('exportBusinessData') || 'Export your business data';
  const exportOptions = t('exportOptions') || 'Export Options';
  const pdfExport = t('pdfExport') || 'PDF Export';
  const jsonExport = t('jsonExport') || 'JSON Export';
  const reportTypes = t('reportTypes') || 'Report Types';
  const whatIncluded = t('whatIncluded') || 'What\'s Exported';
  const userInfo = t('userInfo') || 'User Information';
  const businessInfo = t('businessInfo') || 'Business Information';
  const financialData = t('financialData') || 'Financial Data';
  const schemesData = t('schemesData') || 'Schemes Data';
  const analysisData = t('analysisData') || 'Analysis Data';
  const exportFormat = t('exportFormat') || 'Data is exported in JSON format for personal use.';
  const exportPDF = t('exportPDF') || 'Export PDF';
  const exportJSON = t('exportJSON') || 'Export JSON';

  const exportData = () => {
    const data = {
      userProfile: user,
      timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `business-advisor-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportPDF = () => {
    window.alert(exportPDF);
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <LanguageSwitcher />
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{dataExport}</h1>
        <p className="text-muted-foreground">{exportBusinessData}</p>
      </header>

      <Card>
        <h3 className="mb-3">{exportOptions}</h3>

        <div className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportPDF()}
          >
            {exportPDF}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportData()}
          >
            {exportJSON}
          </Button>
        </div>
      </Card>

      <Card>
        <h3 className="mb-3">{whatIncluded}</h3>
        <ul className="space-y-2 text-sm">
          <li>
            <strong>{userInfo}</strong> Profile and consent data
          </li>
          <li>
            <strong>{businessInfo}</strong> Business details and category
          </li>
          <li>
            <strong>{financialData}</strong> Costs, contributions, and ROI
          </li>
          <li>
            <strong>{schemesData}</strong> Matched government schemes and eligibility
          </li>
          <li>
            <strong>{analysisData}</strong> SWOT and market analysis
          </li>
        </ul>
        <p className="text-xs text-muted-foreground mt-3">
          {exportFormat}
        </p>
      </Card>
    </div>
  );
};

export default ExportManager;
