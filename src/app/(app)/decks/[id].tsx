import { Text } from 'BASE_UI/text';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';
import HeaderBack from '@/common/components/HeaderBack';
import { LoadingScreen } from '@/common/components/LoadingScreen';
import { useDatabase } from '@/lib/db/DatabaseProvider';
import type { Deck } from '@/lib/db/schema';
import { EmptyDeck, TrainingView } from '@/pages/deck-detail/components';
import { useCards } from '@/pages/decks/hooks/useCards';

export default function DeckDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { repository, isLoading: dbLoading } = useDatabase();
  const [deck, setDeck] = useState<Deck | null>(null);
  const [loading, setLoading] = useState(true);
  const { cards, loading: cardsLoading } = useCards(id);

  useEffect(() => {
    if (dbLoading || !repository || !id) {
      setLoading(true);
      return;
    }

    const fetchDeck = async () => {
      try {
        const fetchedDeck = await repository.getDeck(id);
        setDeck(fetchedDeck);
      } catch (error) {
        console.error('Failed to fetch deck:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDeck();
  }, [repository, id, dbLoading]);

  if (loading || cardsLoading) {
    return <LoadingScreen />;
  }

  if (!deck) {
    return (
      <View className="flex-1 items-center justify-center bg-background p-4">
        <Text className="text-foreground">Deck not found</Text>
      </View>
    );
  }

  const hasCards = cards.length > 0;

  return (
    <>
      <Stack.Screen
        options={{
          title: deck.name,
          headerBackTitle: 'Decks',
          headerLeft:
            Platform.OS === 'web' || Platform.OS === 'android' ? () => <HeaderBack /> : undefined,
        }}
      />
      <View className="flex-1 bg-background">
        {hasCards ? <TrainingView cards={cards} deckId={id} /> : <EmptyDeck deckId={id} />}
      </View>
    </>
  );
}
