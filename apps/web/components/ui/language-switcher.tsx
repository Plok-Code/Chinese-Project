'use client';

import { useTranslation } from '@/lib/hooks/useTranslation';

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const languages = [
    { code: 'fr', label: '🇫🇷 Français' },
    { code: 'en', label: '🇬🇧 English' },
  ];

  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode);
  };

  return (
    <div className="flex items-center gap-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => handleLanguageChange(lang.code)}
          className={`px-3 py-1 rounded text-sm transition-colors ${
            i18n.language === lang.code
              ? 'bg-blue-100 text-blue-700'
              : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}