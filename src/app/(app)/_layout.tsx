// import { Settings as SettingsIcon } from '@/lib/ui/icons';
// import { BookOpen } from '@/lib/ui/icons/BookOpen';

import { Icon } from 'BASE_UI/icon';
import { Tabs } from 'expo-router';
import { BookOpen, PcCase, SettingsIcon } from 'lucide-react-native';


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
            headerShown: false,
            tabBarIcon: ({ color }) => <Icon as={BookOpen} color={color} />,
            tabBarButtonTestID: 'decks-tab',
          }}
        />
        <Tabs.Screen
          name="index"
          options={{
            title: 'Index',
            headerShown: false,
            tabBarIcon: ({ color }) => <Icon as={PcCase} color={color} />,
            tabBarButtonTestID: 'index-tab',
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            headerShown: false,
            tabBarIcon: ({ color }) => <Icon as={SettingsIcon} color={color} />,
            tabBarButtonTestID: 'settings-tab',
          }}
        />
      </Tabs>
    </>
  );
}
