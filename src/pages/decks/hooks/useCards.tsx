import { useCallback, useEffect, useState } from 'react';
import type { Rating } from '@/lib/db';
import { useDatabase } from '@/lib/db/DatabaseProvider';
import type { Card } from '@/lib/db/schema';

export function useCards(deckId?: string) {
  const { repository, isLoading: dbLoading } = useDatabase();
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (dbLoading || !repository) {
      setLoading(true);
      return;
    }

    const fetchCards = async () => {
      try {
        const fetchedCards = await repository.getCards(deckId);
        setCards(fetchedCards);
      } catch (error) {
        console.error('Failed to fetch cards:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCards();
  }, [repository, deckId, dbLoading]);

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
        setCards((prev) => [...prev, newCard]);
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
        setCards((prev) => prev.map((c) => (c.id === cardId ? updatedCard : c)));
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
    loading,
    createCard,
    reviewCard,
    getDueCards,
    getCardCount,
    getDueCardCount,
  };
}
