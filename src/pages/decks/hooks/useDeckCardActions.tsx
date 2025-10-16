import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-toast-message';
import { useDatabase } from '@/lib/db/DatabaseProvider';
import type { Deck } from '@/lib/db/schema';

export function useDeckCardActions() {
  const { t } = useTranslation();
  const { repository } = useDatabase();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deckToDelete, setDeckToDelete] = useState<Deck | null>(null);

  const handleEdit = useCallback(
    async (deck: Deck) => {
      // TODO: Navigate to edit deck screen or open edit dialog
      Toast.show({
        type: 'info',
        text1: t('decks.actions.edit'),
        text2: `Editing ${deck.name}`,
      });
      // Example: router.push(`/(app)/decks/${deck.id}/edit`);
    },
    [t]
  );

  const handleDelete = useCallback(
    (deck: Deck) => {
      if (!repository) {
        Toast.show({
          type: 'error',
          text1: t('common.error'),
          text2: t('common.databaseNotReady'),
        });
        return;
      }

      setDeckToDelete(deck);
      setDeleteDialogOpen(true);
    },
    [repository, t]
  );

  const confirmDelete = useCallback(async () => {
    if (!deckToDelete || !repository) return;

    try {
      await repository.deleteDeck(deckToDelete.id);
      Toast.show({
        type: 'success',
        text1: t('decks.actions.deleted'),
        text2: `${deckToDelete.name} ${t('decks.actions.deletedMessage')}`,
      });
      setDeleteDialogOpen(false);
      setDeckToDelete(null);
    } catch (error) {
      console.error('Failed to delete deck:', error);
      Toast.show({
        type: 'error',
        text1: t('common.error'),
        text2: t('decks.actions.deleteError'),
      });
    }
  }, [deckToDelete, repository, t]);

  const cancelDelete = useCallback(() => {
    setDeleteDialogOpen(false);
    setDeckToDelete(null);
  }, []);

  const handleAddCard = useCallback(
    async (deck: Deck) => {
      // Navigate to deck detail and trigger add card dialog
      router.push(`/(app)/decks/${deck.id}` as `/decks/${string}`);
      Toast.show({
        type: 'info',
        text1: t('decks.actions.addCard'),
        text2: `Adding card to ${deck.name}`,
      });
    },
    [t]
  );

  const handleImportCard = useCallback(
    async (deck: Deck) => {
      // TODO: Open import card dialog or navigate to import screen
      Toast.show({
        type: 'info',
        text1: t('decks.actions.importCard'),
        text2: `Importing to ${deck.name}`,
      });
      // Example: open file picker or navigate to import screen
    },
    [t]
  );

  return {
    handleEdit,
    handleDelete,
    handleAddCard,
    handleImportCard,
    deleteDialogOpen,
    deckToDelete,
    confirmDelete,
    cancelDelete,
  };
}
