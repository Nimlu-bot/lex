import { useAuth } from '@clerk/clerk-expo';
import { router } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { useTable } from 'tinybase/ui-react';
import { useDatabase } from '@/lib/db/DatabaseProvider';
import type { Card, Deck } from '@/lib/db/schema';
import { getStore } from '@/lib/db/store';

export function useAllCards() {
  const { repository, isLoading: dbLoading } = useDatabase();
  const { userId } = useAuth();
  const store = getStore();

  // Reactively subscribe to cards table changes
  // biome-ignore lint/suspicious/noExplicitAny: TinyBase store type compatibility
  const cardsTable = useTable('cards', store as any);
  // biome-ignore lint/suspicious/noExplicitAny: TinyBase store type compatibility
  const decksTable = useTable('decks', store as any);

  // Filter and transform cards for current user
  const cards = useMemo(() => {
    if (!userId) return [];
    return Object.values(cardsTable)
      .filter((card) => card.userId === userId && card.isActive)
      .map(
        (card) =>
          ({
            ...card,
            deckIds: JSON.parse(card.deckIds as string),
          }) as Card
      );
  }, [cardsTable, userId]);

  // Get decks for reference
  const decks = useMemo(() => {
    if (!userId) return [];
    return Object.values(decksTable)
      .filter((deck) => deck.userId === userId && deck.isActive)
      .map((deck) => deck as Deck);
  }, [decksTable, userId]);

  // Get deck names for a card
  const getDeckNames = useCallback(
    (deckIds: string[]) => {
      return deckIds
        .map((deckId) => decks.find((deck) => deck.id === deckId)?.name)
        .filter(Boolean) as string[];
    },
    [decks]
  );

  // Navigate to card detail
  const handleCardPress = useCallback((cardId: string) => {
    router.push(`/(app)/cards/${cardId}`);
  }, []);

  // Delete a card
  const handleDeleteCard = useCallback(
    async (cardId: string) => {
      if (!repository) {
        throw new Error('Database not ready');
      }
      try {
        await repository.deleteCard(cardId);
        // No need to update state manually - useTable will react to changes
      } catch (error) {
        console.error('Failed to delete card:', error);
        throw error;
      }
    },
    [repository]
  );

  return {
    cards,
    decks,
    getDeckNames,
    handleCardPress,
    handleDeleteCard,
    loading: dbLoading,
  };
}
