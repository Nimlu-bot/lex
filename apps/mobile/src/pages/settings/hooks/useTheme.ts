import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Appearance } from 'react-native';
import { useMMKVString } from 'react-native-mmkv';
import type { ColorSchemeType } from '@/common/types';

export const useTheme = () => {
  const { setColorScheme } = useColorScheme();
  const { t } = useTranslation();

  const [selectedTheme, setSelectedTheme] = useMMKVString('SELECTED_THEME');
  const resolvedTheme = (selectedTheme as ColorSchemeType) ?? 'system';

  const themes = React.useMemo(
    () => [
      { label: `${t('settings.theme.light')} 🌞`, value: 'light' as ColorSchemeType },
      { label: `${t('settings.theme.dark')} 🌙`, value: 'dark' as ColorSchemeType },
      { label: `${t('settings.theme.system')} ⚙️`, value: 'system' as ColorSchemeType },
    ],
    [t]
  );

  const handleThemeChange = React.useCallback(
    (value: string) => {
      const newTheme = value as ColorSchemeType;
      setSelectedTheme(newTheme);

      if (newTheme === 'system') {
        // Resolve system theme immediately
        const deviceTheme = Appearance.getColorScheme() ?? 'light';
        setColorScheme(deviceTheme);
      } else {
        setColorScheme(newTheme);
      }
    },
    [setColorScheme, setSelectedTheme]
  );

  const currentTheme = React.useMemo(
    () => themes.find((theme) => theme.value === resolvedTheme),
    [resolvedTheme, themes]
  );

  return {
    selectedTheme: resolvedTheme,
    themes,
    currentTheme,
    handleThemeChange,
  };
};
