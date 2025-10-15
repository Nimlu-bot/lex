import { useCallback, useEffect, useState } from 'react';

import { useDatabase } from '@/lib/db/DatabaseProvider';
import type { Deck } from '@/lib/db/schema';

export function useDecks() {
  const { repository, isLoading: dbLoading } = useDatabase();
  const [decks, setDecks] = useState<Deck[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (dbLoading || !repository) {
      setLoading(true);
      return;
    }

    const fetchDecks = async () => {
      try {
        const fetchedDecks = await repository.getDecks();
        setDecks(fetchedDecks);
      } catch (error) {
        console.error('Failed to fetch decks:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDecks();
  }, [repository, dbLoading]);

  const handleCreateDeck = useCallback(
    async (name: string, description?: string, color?: string) => {
      if (!repository) {
        throw new Error('Database not ready');
      }
      try {
        const newDeck = await repository.createDeck({
          name,
          description: description || '',
          color: color || '#3B82F6',
        });
        setDecks((prev) => [...prev, newDeck]);
        return newDeck;
      } catch (error) {
        console.error('Failed to create deck:', error);
        throw error;
      }
    },
    [repository]
  );

  const handleDeckPress = useCallback((deckId: string) => {
    console.log(`Navigate to deck: ${deckId}`);
    // Navigate to deck detail screen
  }, []);

  const handleDeleteDeck = useCallback(
    async (deckId: string) => {
      if (!repository) {
        throw new Error('Database not ready');
      }
      try {
        await repository.deleteDeck(deckId);
        setDecks((prev) => prev.filter((d) => d.id !== deckId));
      } catch (error) {
        console.error('Failed to delete deck:', error);
        throw error;
      }
    },
    [repository]
  );

  const handleImportComplete = useCallback(() => {
    console.log('Import completed, refresh deck list');
    // Refetch decks after import
  }, []);

  return {
    handleCreateDeck,
    handleDeckPress,
    handleDeleteDeck,
    handleImportComplete,
    decks,
    loading,
  };
}
