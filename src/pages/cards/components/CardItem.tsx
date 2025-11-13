import { Badge } from 'BASE_UI/badge';
import { Text } from 'BASE_UI/text';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import type { Card } from '@/lib/db/schema';
import { useAllCards } from '../hooks/useAllCards';
import { SwipeableCardItem } from './SwipeableCardItem';

type Props = {
  card: Card;
};

export function CardItem({ card }: Props) {
  const { t } = useTranslation();
  const { handleCardPress, getDeckNames } = useAllCards();
  const [isSwiping, setIsSwiping] = useState(false);
  const deckNames = getDeckNames(card.deckIds);

  const handlePress = () => {
    if (!isSwiping) {
      handleCardPress(card.id);
    }
  };

  // Truncate back text to first line
  const backPreview = card.back.split('\n')[0].slice(0, 100);
  const isBackTruncated = card.back.length > 100 || card.back.includes('\n');

  return (
    <SwipeableCardItem card={card} onSwiping={setIsSwiping}>
      <View className="border-border border p-4 bg-background">
        <Pressable onPress={handlePress}>
          <View className="mb-3">
            {/* Card Front */}
            <Text className="text-foreground mb-2 text-lg font-semibold">{card.front}</Text>

            {/* Card Back Preview */}
            <Text className="text-muted-foreground text-sm mb-2">
              {backPreview}
              {isBackTruncated ? '...' : ''}
            </Text>
          </View>

          {/* Deck Information & Metadata */}
          <View className="flex-row items-center flex-wrap gap-2">
            {/* Deck badges */}
            {deckNames.map((deckName) => (
              <Badge key={deckName} variant="outline">
                <Text className="text-xs">{deckName}</Text>
              </Badge>
            ))}

            {/* Due status */}
            {new Date(card.due) <= new Date() && (
              <Badge variant="default">
                <Text className="text-xs">Due</Text>
              </Badge>
            )}

            {/* Created date */}
            <Text className="text-muted-foreground ml-auto text-xs">
              {t('cards.created', { date: new Date(card.createdAt || '').toLocaleDateString() })}
            </Text>
          </View>
        </Pressable>
      </View>
    </SwipeableCardItem>
  );
}
