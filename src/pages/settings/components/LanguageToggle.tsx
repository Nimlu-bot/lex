import { Button } from 'BASE_UI/button';
import { Text } from 'BASE_UI/text';
import { useSelectedLanguage } from '@/i18n';

export function LanguageToggle() {
  const { language, setLanguage } = useSelectedLanguage();

  return (
    <Button
      className="rounded-full"
      onPress={() => setLanguage(language === 'en' ? 'ru' : 'en')}
      size="icon"
      variant="ghost"
    >
      <Text className="size-6">{language === 'en' ? 'EN' : 'RU'}</Text>
    </Button>
  );
}
