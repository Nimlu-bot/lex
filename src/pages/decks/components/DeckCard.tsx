import { Badge } from 'BASE_UI/badge';
import { Text } from 'BASE_UI/text';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import type { Deck } from '@/lib/db/schema';
import { useCards } from '../hooks/useCards';
import { useDecks } from '../hooks/useDecks';
import { SwipeableDeckCard } from './SwipeableDeckCard';

type Props = {
  deck: Deck;
};
export function DeckCard({ deck }: Props) {
  const { t } = useTranslation();
  const { handleDeckPress } = useDecks();
  const { getCardCount, getDueCardCount } = useCards();
  const [isSwiping, setIsSwiping] = useState(false);
  const cardCount = getCardCount(deck.id);
  const dueCount = getDueCardCount(deck.id);

  const handlePress = () => {
    if (!isSwiping) {
      handleDeckPress(deck.id);
    }
  };

  return (
    <SwipeableDeckCard deck={deck} onSwiping={setIsSwiping}>
      <View className="border-border border p-4 bg-background">
        <Pressable onPress={handlePress}>
          <View className="mb-3 flex-row items-start justify-between">
            <View className="flex-1">
              <Text className="text-foreground mb-1 text-lg font-semibold">{deck.name}</Text>
              {deck.description ? (
                <Text className="text-muted-foreground text-sm">{deck.description}</Text>
              ) : null}
            </View>

            <View className="flex-row items-center gap-2">
              <View
                className="size-4 rounded-full"
                style={{ backgroundColor: deck.color || '#3B82F6' }}
              />
            </View>
          </View>

          <View className="flex-row items-center gap-3">
            <Badge variant="secondary">
              <Text className="text-xs">
                {cardCount} card{cardCount !== 1 ? 's' : ''}
              </Text>
            </Badge>

            {dueCount > 0 ? (
              <Badge variant="default">
                <Text className="text-xs">{dueCount} due</Text>
              </Badge>
            ) : null}

            <Text className="text-muted-foreground ml-auto text-xs">
              {t('decks.created', { date: new Date(deck.createdAt || '').toLocaleDateString() })}
            </Text>
          </View>
        </Pressable>
      </View>
    </SwipeableDeckCard>
  );
}
