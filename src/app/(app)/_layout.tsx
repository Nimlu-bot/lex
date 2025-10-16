// import { Settings as SettingsIcon } from '@/lib/ui/icons';
// import { BookOpen } from '@/lib/ui/icons/BookOpen';

import { Icon } from 'BASE_UI/icon';
import { Tabs } from 'expo-router';
import { BookOpen, PcCase, SettingsIcon } from 'lucide-react-native';
import { View } from 'react-native';
import { UserMenu } from '@/common/components/user-menu';
import { LanguageToggle } from '@/pages/settings/components/LanguageToggle';
import { ThemeToggle } from '@/pages/settings/components/ThemeToggle';

const header = () => (
  <View className="top-safe absolute left-0 right-0 flex-row justify-between px-4 py-2 web:mx-2">
    <ThemeToggle />
    <View className="flex-row items-center gap-2">
      <LanguageToggle />
      <UserMenu />
    </View>
  </View>
);


export default function TabLayout() {
  //   const hideSplash = useCallback(async () => {
  //     await SplashScreen.hideAsync();
  //   }, []);

  return (
    <>
      {/* <Stack.Screen options={SCREEN_OPTIONS} /> */}
      <Tabs>
        <Tabs.Screen
          name="decks"
          options={{
            title: 'Decks',
            header: header,
            tabBarIcon: ({ color }) => <Icon as={BookOpen} color={color} />,
            tabBarButtonTestID: 'decks-tab',
          }}
        />
        <Tabs.Screen
          name="index"
          options={{
            title: 'Index',
            header: header,
            tabBarIcon: ({ color }) => <Icon as={PcCase} color={color} />,
            tabBarButtonTestID: 'index-tab',
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            header: header,
            headerShown: false,
            tabBarIcon: ({ color }) => <Icon as={SettingsIcon} color={color} />,
            tabBarButtonTestID: 'settings-tab',
          }}
        />
        <Tabs.Screen
          name="decks/[id]"
          options={{
            href: null, // This hides it from tabs
          }}
        />
      </Tabs>
    </>
  );
}
