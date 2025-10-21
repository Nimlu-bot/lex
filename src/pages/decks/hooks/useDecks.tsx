import { useAuth } from '@clerk/clerk-expo';
import { router } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { useTable } from 'tinybase/ui-react';
import { useDatabase } from '@/lib/db/DatabaseProvider';
import type { Deck } from '@/lib/db/schema';
import { getStore } from '@/lib/db/store';

export function useDecks() {
  const { repository, isLoading: dbLoading } = useDatabase();
  const { userId } = useAuth();
  const store = getStore();
  
  // Reactively subscribe to decks table changes
  // biome-ignore lint/suspicious/noExplicitAny: TinyBase store type compatibility
  const decksTable = useTable('decks', store as any);
  
  // Filter and transform decks for current user
  const decks = useMemo(() => {
    if (!userId) return [];
    return Object.values(decksTable)
      .filter((deck) => deck.userId === userId && deck.isActive)
      .map((deck) => deck as Deck);
  }, [decksTable, userId]);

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
        // No need to update state manually - useTable will react to changes
        return newDeck;
      } catch (error) {
        console.error('Failed to create deck:', error);
        throw error;
      }
    },
    [repository]
  );

  const handleDeckPress = useCallback((deckId: string) => {
    router.push(`/(app)/decks/${deckId}`);
  }, []);

  const handleDeleteDeck = useCallback(
    async (deckId: string) => {
      if (!repository) {
        throw new Error('Database not ready');
      }
      try {
        await repository.deleteDeck(deckId);
        // No need to update state manually - useTable will react to changes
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
    loading: dbLoading,
  };
}
