import { useAuth } from '@clerk/clerk-expo';
import { useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { useTable } from 'tinybase/ui-react';
import { useDatabase } from '@/lib/db/DatabaseProvider';
import type { Card, Deck } from '@/lib/db/schema';
import { getStore } from '@/lib/db/store';

export function useCardDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { repository, isLoading: dbLoading } = useDatabase();
  const { userId } = useAuth();
  const store = getStore();

  // Reactively subscribe to cards table changes
  // biome-ignore lint/suspicious/noExplicitAny: TinyBase store type compatibility
  const cardsTable = useTable('cards', store as any);
  // biome-ignore lint/suspicious/noExplicitAny: TinyBase store type compatibility
  const decksTable = useTable('decks', store as any);

  const [loading, setLoading] = useState(false);

  // Get the specific card
  const card = useMemo(() => {
    if (!userId || !id) return null;
    const cardData = cardsTable[id];
    if (!cardData || cardData.userId !== userId || !cardData.isActive) {
      return null;
    }
    return {
      ...cardData,
      deckIds: JSON.parse(cardData.deckIds as string),
    } as Card;
  }, [cardsTable, userId, id]);

  // Get decks for reference
  const decks = useMemo(() => {
    if (!userId) return [];
    return Object.values(decksTable)
      .filter((deck) => deck.userId === userId && deck.isActive)
      .map((deck) => deck as Deck);
  }, [decksTable, userId]);

  // Get deck names for the card
  const cardDecks = useMemo(() => {
    if (!card) return [];
    return card.deckIds
      .map((deckId) => decks.find((deck) => deck.id === deckId))
      .filter(Boolean) as Deck[];
  }, [card, decks]);

  // Update card
  const updateCard = useCallback(
    async (updates: Partial<Omit<Card, 'id' | 'userId' | 'createdAt'>>) => {
      if (!repository || !id) {
        throw new Error('Database not ready or invalid card ID');
      }
      setLoading(true);
      try {
        const updatedCard = await repository.updateCard(id, updates);
        return updatedCard;
      } catch (error) {
        console.error('Failed to update card:', error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [repository, id]
  );

  // Delete card
  const deleteCard = useCallback(async () => {
    if (!repository || !id) {
      throw new Error('Database not ready or invalid card ID');
    }
    setLoading(true);
    try {
      await repository.deleteCard(id);
    } catch (error) {
      console.error('Failed to delete card:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [repository, id]);

  return {
    card,
    cardDecks,
    allDecks: decks,
    updateCard,
    deleteCard,
    loading: dbLoading || loading,
  };
}
