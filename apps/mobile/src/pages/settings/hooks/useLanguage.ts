import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { useSelectedLanguage } from '@/i18n';
import type { Language } from '@/i18n/resources';

export const useLanguage = () => {
  const { currentLanguage, setLanguage } = useSelectedLanguage();
  const { t } = useTranslation();

  const languages = React.useMemo(
    () => [
      { label: 'English', value: 'en' as Language },
      { label: 'Русский', value: 'ru' as Language },
    ],
    []
  );

  const translatedLanguages = React.useMemo(
    () => [
      { label: t('settings.english'), value: 'en' as Language },
      { label: t('settings.russian'), value: 'ru' as Language },
    ],
    [t]
  );

  const selectedLanguage = React.useMemo(
    () => translatedLanguages.find((lang) => lang.value === currentLanguage),
    [currentLanguage, translatedLanguages]
  );

  const handleLanguageChange = React.useCallback(
    (value: string) => {
      setLanguage(value as Language);
    },
    [setLanguage]
  );

  return {
    currentLanguage,
    setLanguage,
    languages, // Native language names for selection screen
    translatedLanguages, // Translated language names for display
    selectedLanguage,
    handleLanguageChange,
  };
};
