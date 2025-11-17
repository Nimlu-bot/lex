import { router } from 'expo-router';
import { useCallback } from 'react';
import { useTheme } from '../hooks/useTheme';
import { Item } from './Item';

export const ThemeItem = () => {
  const { currentTheme } = useTheme();

  const handlePress = useCallback(() => {
    router.push('/(app)/settings/theme-selection');
  }, []);

  return <Item onPress={handlePress} text="settings.theme.title" value={currentTheme?.label} />;
};
