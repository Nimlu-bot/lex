import { Button } from 'BASE_UI/button';
import { Icon } from 'BASE_UI/icon';
import { Text } from 'BASE_UI/text';
import { BookOpen } from 'lucide-react-native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useCards } from '@/pages/decks/hooks/useCards';
import { CreateFirstCardDialog } from './CreateFirstCardDialog';

interface EmptyDeckProps {
  deckId: string;
}

export function EmptyDeck({ deckId }: EmptyDeckProps) {
  const { t } = useTranslation();
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const { createCard } = useCards(deckId);

  const handleCreateCard = async (front: string, back: string) => {
    await createCard(front, back, [deckId]);
  };

  return (
    <>
      <View className="flex-1 items-center justify-center p-6">
        <View className="items-center gap-4 max-w-md">
          <View className="rounded-full bg-primary/10 p-6">
            <Icon as={BookOpen} className="text-primary" size={48} />
          </View>
          <View className="gap-2 items-center">
            <Text className="text-2xl font-bold text-foreground text-center">
              {t('decks.empty_deck.title')}
            </Text>
            <Text className="text-base text-muted-foreground text-center">
              {t('decks.empty_deck.description')}
            </Text>
          </View>
          <Button className="mt-4" onPress={() => setShowCreateDialog(true)} size="lg">
            <Text className="text-lg">{t('decks.empty_deck.create_button')}</Text>
          </Button>
        </View>
      </View>

      <CreateFirstCardDialog
        onCreateCard={handleCreateCard}
        onOpenChange={setShowCreateDialog}
        open={showCreateDialog}
      />
    </>
  );
}
