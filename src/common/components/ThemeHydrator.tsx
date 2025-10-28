import { useColorScheme } from 'nativewind';
import { type ReactNode, useEffect, useState } from 'react';
import { Appearance } from 'react-native';
import type { ColorSchemeType } from '@/common/types';
import { storage } from '@/lib/storage';

const SELECTED_THEME = 'SELECTED_THEME';

/**
 * ThemeHydrator runs once on mount to synchronize the stored user-selected theme
 * with nativewind's color scheme before the rest of the UI renders significantly.
 * Keeps UI consistent after cold start without relying on deprecated loadSelectedTheme.
 */
export const ThemeHydrator = ({ children }: { children: ReactNode }) => {
  const { setColorScheme } = useColorScheme();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = storage.getString(SELECTED_THEME) as ColorSchemeType | undefined;
      if (stored) {
        if (stored === 'system') {
          // Resolve system theme to actual device theme
          const deviceTheme = Appearance.getColorScheme() ?? 'light';
          setColorScheme(deviceTheme);

          // Listen for system theme changes
          const subscription = Appearance.addChangeListener(({ colorScheme: newColorScheme }) => {
            const resolvedTheme = newColorScheme ?? 'light';
            setColorScheme(resolvedTheme);
          });

          // Store the subscription cleanup in a way that persists
          return () => subscription.remove();
        } else {
          // For 'light' or 'dark', set directly
          setColorScheme(stored);
        }
      }
    } finally {
      setHydrated(true);
    }
  }, [setColorScheme]);

  // Optionally could return splash placeholder until hydrated.
  if (!hydrated) return null;
  return <>{children}</>;
};
