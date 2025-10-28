import { Text } from 'BASE_UI/text';
import { useAuth } from '@clerk/clerk-expo';
import { Stack } from 'expo-router';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { UserMenu } from '@/common/components/UserMenu';

export default function Layout() {
  const { isSignedIn } = useAuth();
  const { t } = useTranslation();

  const settingScreenOptions = useMemo(() => {
    return {
      headerShadowVisible: false,
      headerTransparent: false,
      headerTitle: () => (
        <View className="flex-row justify-center px-4 py-2 web:mx-2">
          <Text className="text-xl font-bold">{t('settings.title')}</Text>
        </View>
      ),
      headerRight: () => (
        <View className="justify-center items-center px-4 py-2 web:mx-2">
          <UserMenu />
        </View>
      ),
    };
  }, [t]);

  return (
    <Stack>
      {/* Screens only shown when the user IS signed in */}
      <Stack.Protected guard={!!isSignedIn}>
        <Stack.Screen name="index" options={settingScreenOptions} />
        <Stack.Screen name="language-selection" options={settingScreenOptions} />
        <Stack.Screen name="theme-selection" options={settingScreenOptions} />
      </Stack.Protected>

      {/* Screens outside the guards are accessible to everyone (e.g. not found) */}
    </Stack>
  );
}
