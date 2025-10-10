import { useColorScheme } from 'nativewind';
import { type ReactNode, useEffect, useState } from 'react';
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
        setColorScheme(stored);
      }
    } finally {
      setHydrated(true);
    }
  }, [setColorScheme]);

  // Optionally could return splash placeholder until hydrated.
  if (!hydrated) return null;
  return <>{children}</>;
};
