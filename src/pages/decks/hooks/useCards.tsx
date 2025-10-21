import { useAuth } from '@clerk/clerk-expo';
import { useCallback, useMemo } from 'react';
import { useTable } from 'tinybase/ui-react';
import type { Rating } from '@/lib/db';
import { useDatabase } from '@/lib/db/DatabaseProvider';
import type { Card } from '@/lib/db/schema';
import { getStore } from '@/lib/db/store';

export function useCards(deckId?: string) {
  const { repository, isLoading: dbLoading } = useDatabase();
  const { userId } = useAuth();
  const store = getStore();

  // Reactively subscribe to cards table changes
  // biome-ignore lint/suspicious/noExplicitAny: TinyBase store type compatibility
  const cardsTable = useTable('cards', store as any);

  // Filter and transform cards for current user and optionally by deckId
  const cards = useMemo(() => {
    if (!userId) return [];
    return Object.values(cardsTable)
      .filter((card) => {
        if (card.userId !== userId || !card.isActive) return false;
        if (deckId) {
          const deckIds = JSON.parse(card.deckIds as string) as string[];
          return deckIds.includes(deckId);
        }
        return true;
      })
      .map(
        (card) =>
          ({
            ...card,
            deckIds: JSON.parse(card.deckIds as string),
          }) as Card
      );
  }, [cardsTable, userId, deckId]);

  // Create a new card
  const createCard = useCallback(
    async (
      front: string,
      back: string,
      deckIds: string[],
      options?: {
        difficulty?: number;
        context?: string;
        pronunciation?: string;
        partOfSpeech?: string;
        tags?: string;
      }
    ) => {
      if (!repository) {
        throw new Error('Database not ready');
      }
      try {
        const newCard = await repository.createCard({
          front,
          back,
          deckIds,
          difficulty: options?.difficulty,
          context: options?.context,
          pronunciation: options?.pronunciation,
          partOfSpeech: options?.partOfSpeech,
          tags: options?.tags,
        } as Parameters<typeof repository.createCard>[0]);
        // No need to update state manually - useTable will react to changes
        return newCard;
      } catch (error) {
        console.error('Failed to create card:', error);
        throw error;
      }
    },
    [repository]
  );

  // Review a card with FSRS
  const reviewCard = useCallback(
    async (
      cardId: string,
      rating: typeof Rating.Again | typeof Rating.Hard | typeof Rating.Good | typeof Rating.Easy
    ) => {
      if (!repository) {
        throw new Error('Database not ready');
      }
      try {
        const updatedCard = await repository.reviewCard(cardId, rating);
        // No need to update state manually - useTable will react to changes
        return updatedCard;
      } catch (error) {
        console.error('Failed to review card:', error);
        throw error;
      }
    },
    [repository]
  );

  // Get cards due for review
  const getDueCards = useCallback(async () => {
    if (!repository) {
      return [];
    }
    try {
      return await repository.getDueCards(deckId);
    } catch (error) {
      console.error('Failed to get due cards:', error);
      return [];
    }
  }, [repository, deckId]);

  // Count cards per deck
  const getCardCount = useCallback(
    (targetDeckId: string) => {
      return cards.filter((card) => card.deckIds.includes(targetDeckId)).length;
    },
    [cards]
  );

  // Count due cards per deck
  const getDueCardCount = useCallback(
    (targetDeckId: string) => {
      const now = new Date();
      return cards.filter((card) => {
        if (!card.deckIds.includes(targetDeckId)) return false;
        const dueDate = new Date(card.due);
        return dueDate <= now;
      }).length;
    },
    [cards]
  );

  return {
    cards,
    loading: dbLoading,
    createCard,
    reviewCard,
    getDueCards,
    getCardCount,
    getDueCardCount,
  };
}
