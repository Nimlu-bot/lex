import { Button } from 'BASE_UI/button';
import { Icon } from 'BASE_UI/icon';
import { MoonStarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { storage } from '@/lib/storage';

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

export function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  const handleToggleTheme = () => {
    toggleColorScheme();
    // Save the new theme to storage after toggling
    const newTheme = colorScheme === 'dark' ? 'light' : 'dark';
    storage.set('SELECTED_THEME', newTheme);
  };

  return (
    <Button className="rounded-full" onPress={handleToggleTheme} size="icon" variant="ghost">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-6" />
    </Button>
  );
}
