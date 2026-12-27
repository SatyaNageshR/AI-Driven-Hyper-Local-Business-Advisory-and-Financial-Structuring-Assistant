import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <div className="flex items-center gap-2">
      <select
        onChange={(e) => {
          const selectedLang = e.target.value;
          if (selectedLang && typeof window !== 'undefined') {
            ;(window as any).i18next?.changeLanguage(selectedLang);
          }
        }}
        defaultValue="en"
      >
        <option value="en">{t('english') || 'English'}</option>
        <option value="te">{t('telugu') || 'తెలుగు'}</option>
        <option value="hi">{t('hindi') || 'हिंदी'}</option>
      </select>
    </div>
  );
};

export default LanguageSwitcher;
