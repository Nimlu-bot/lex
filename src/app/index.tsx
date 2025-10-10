import { Button } from 'BASE_UI/button';
import { Icon } from 'BASE_UI/icon';
import { Text } from 'BASE_UI/text';
import { useUser } from '@clerk/clerk-expo';
import { Link, Stack } from 'expo-router';
import { MoonStarIcon, SunIcon, XIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useTranslation } from 'react-i18next';
import { Image, type ImageStyle, View } from 'react-native';
import { UserMenu } from '@/common/components/user-menu';
import { useSelectedLanguage } from '@/i18n';

const LOGO = {
  light: require('ASSETS/images/react-native-reusables-light.png'),
  dark: require('ASSETS/images/react-native-reusables-dark.png'),
};

const CLERK_LOGO = {
  light: require('ASSETS/images/clerk-logo-light.png'),
  dark: require('ASSETS/images/clerk-logo-dark.png'),
};

const LOGO_STYLE: ImageStyle = {
  height: 36,
  width: 40,
};

const SCREEN_OPTIONS = {
  header: () => (
    <View className="top-safe absolute left-0 right-0 flex-row justify-between px-4 py-2 web:mx-2">
      <ThemeToggle />
      <View className="flex-row items-center gap-2">
        <LanguageToggle />
        <UserMenu />
      </View>
    </View>
  ),
};

export default function Screen() {
  const { colorScheme } = useColorScheme();
  const { user } = useUser();
  const { t } = useTranslation();

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <View className="flex-1 items-center justify-center gap-8 p-4">
        <View className="flex-row items-center justify-center gap-3.5">
          <Image
            resizeMode="contain"
            source={CLERK_LOGO[colorScheme ?? 'light']}
            style={LOGO_STYLE}
          />
          <Icon as={XIcon} className="mr-1 size-5" />
          <Image resizeMode="contain" source={LOGO[colorScheme ?? 'light']} style={LOGO_STYLE} />
        </View>
        <View className="max-w-sm gap-2 px-4">
          <Text className="text-3xl font-medium" variant="h1">
            Make it yours{user?.firstName ? `, ${user.firstName}` : ''}.
          </Text>
          <Text className="ios:text-foreground text-center font-mono text-sm text-muted-foreground">
            {t('welcome')}
          </Text>
        </View>
        <View className="gap-2">
          <Link asChild href="https://go.clerk.com/8e6CCee">
            <Button size="sm">
              <Text>Explore Clerk Docs</Text>
            </Button>
          </Link>
        </View>
      </View>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <Button className="rounded-full" onPress={toggleColorScheme} size="icon" variant="ghost">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-6" />
    </Button>
  );
}

function LanguageToggle() {
  const { language, setLanguage } = useSelectedLanguage();

  return (
    <Button
      className="rounded-full"
      onPress={() => setLanguage(language === 'en' ? 'ru' : 'en')}
      size="icon"
      variant="ghost"
    >
      <Text className="size-6">{language === 'en' ? 'RU' : 'EN'}</Text>
    </Button>
  );
}
