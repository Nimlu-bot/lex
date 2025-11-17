import { router } from 'expo-router';
import * as React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Item } from './Item';

export const LanguageItem = () => {
  const { selectedLanguage } = useLanguage();

  const handlePress = React.useCallback(() => {
    router.push('/(app)/settings/language-selection');
  }, []);

  return <Item onPress={handlePress} text="settings.language" value={selectedLanguage?.label} />;
};
