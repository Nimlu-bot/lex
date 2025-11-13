import { Icon } from 'BASE_UI/icon';
import { Text } from 'BASE_UI/text';
import { CreditCard } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

export function NoCards() {
  const { t } = useTranslation();

  return (
    <View className="flex-1 items-center justify-center p-8">
      <Icon as={CreditCard} color="#9CA3AF" size={64} />
      <Text className="text-muted-foreground text-center text-lg font-medium mt-4">
        {t('cards.noCards.title')}
      </Text>
      <Text className="text-muted-foreground text-center text-sm mt-2">
        {t('cards.noCards.description')}
      </Text>
    </View>
  );
}
