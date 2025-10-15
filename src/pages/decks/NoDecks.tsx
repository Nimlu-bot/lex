import { Button } from 'BASE_UI/button';
import { Text } from 'BASE_UI/text';
import { Plus } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { CreateDeckDialog } from './components/CreateDeckDialog';

type Props = {
  handleCreateDeck: (name: string, description?: string, color?: string) => Promise<unknown>;
};

export function NoDecks({ handleCreateDeck }: Props) {
  const { t } = useTranslation();
  return (
    <View className="flex-1 items-center justify-center gap-4 p-8">
      <Text className="text-center text-lg font-semibold text-primary">
        {t('decks.no_decks_title')}
      </Text>
      <Text className="text-center text-sm text-muted-foreground">
        {t('decks.no_decks_message')}
      </Text>
      <CreateDeckDialog handleCreateDeck={handleCreateDeck}>
        <Button className="px-6" variant="outline">
          <Text className="text-primary font-medium">{t('decks.create_first')}</Text>
        </Button>
      </CreateDeckDialog>
    </View>
  );
}
