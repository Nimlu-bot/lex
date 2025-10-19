import * as DocumentPicker from 'expo-document-picker';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-toast-message';
import { useDatabase } from '@/lib/db/DatabaseProvider';
import type { Deck } from '@/lib/db/schema';
import { parseMarkdownCards } from '@/lib/utils/cardImport';

export function useDeckCardActions() {
  const { t } = useTranslation();
  const { repository } = useDatabase();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deckToDelete, setDeckToDelete] = useState<Deck | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deckToEdit, setDeckToEdit] = useState<Deck | null>(null);
  const [addCardDialogOpen, setAddCardDialogOpen] = useState(false);
  const [deckToAddCard, setDeckToAddCard] = useState<Deck | null>(null);

  const handleEdit = useCallback(
    async (deck: Deck) => {
      if (!repository) {
        Toast.show({
          type: 'error',
          text1: t('common.error'),
          text2: t('common.databaseNotReady'),
        });
        return;
      }

      setDeckToEdit(deck);
      setEditDialogOpen(true);
    },
    [repository, t]
  );

  const handleUpdateDeck = useCallback(
    async (id: string, name: string, description?: string, color?: string) => {
      if (!repository) return;

      try {
        await repository.updateDeck(id, {
          name,
          description,
          color,
        });
        Toast.show({
          type: 'success',
          text1: t('decks.actions.updated'),
          text2: t('decks.actions.updatedMessage'),
        });
      } catch (error) {
        console.error('Failed to update deck:', error);
        Toast.show({
          type: 'error',
          text1: t('common.error'),
          text2: t('decks.actions.updateError'),
        });
        throw error;
      }
    },
    [repository, t]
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
      if (!repository) {
        Toast.show({
          type: 'error',
          text1: t('common.error'),
          text2: t('common.databaseNotReady'),
        });
        return;
      }

      setDeckToAddCard(deck);
      setAddCardDialogOpen(true);
    },
    [repository, t]
  );

  const handleCreateCard = useCallback(
    async (front: string, back: string) => {
      if (!repository || !deckToAddCard) return;

      try {
        await repository.createCard({
          front,
          back,
          deckIds: [deckToAddCard.id],
          difficulty: 0,
        });
        setAddCardDialogOpen(false);
      } catch (error) {
        console.error('Failed to create card:', error);
        throw error;
      }
    },
    [repository, deckToAddCard]
  );

  const handleImportCard = useCallback(
    async (deck: Deck) => {
      if (!repository) {
        Toast.show({
          type: 'error',
          text1: t('common.error'),
          text2: t('common.databaseNotReady'),
        });
        return;
      }

      try {
        // Open file picker for .md files
        const result = await DocumentPicker.getDocumentAsync({
          type: 'text/markdown',
          copyToCacheDirectory: true,
          multiple: false,
        });

        if (result.canceled) {
          return;
        }

        const file = result.assets[0];

        // Validate file extension
        if (!file.name.toLowerCase().endsWith('.md')) {
          Toast.show({
            type: 'error',
            text1: t('common.error'),
            text2: t('decks.import.invalidFileType'),
          });
          return;
        }

        // Read file content
        const response = await fetch(file.uri);
        const content = await response.text();

        // Parse cards from markdown
        const parsedCards = parseMarkdownCards(content);

        if (parsedCards.length === 0) {
          Toast.show({
            type: 'warning',
            text1: t('decks.import.noCards'),
            text2: t('decks.import.noCardsMessage'),
          });
          return;
        }

        // Import cards to the deck
        let importedCount = 0;
        for (const card of parsedCards) {
          try {
            await repository.createCard({
              front: card.front,
              back: card.back,
              deckIds: [deck.id],
              difficulty: 0,
            });
            importedCount++;
          } catch (error) {
            console.error('Failed to import card:', error);
          }
        }

        if (importedCount > 0) {
          Toast.show({
            type: 'success',
            text1: t('decks.import.success'),
            text2: t('decks.import.successMessage', { count: importedCount, deck: deck.name }),
          });
        } else {
          Toast.show({
            type: 'error',
            text1: t('common.error'),
            text2: t('decks.import.importError'),
          });
        }
      } catch (error) {
        console.error('Failed to import cards:', error);
        Toast.show({
          type: 'error',
          text1: t('common.error'),
          text2: t('decks.import.importError'),
        });
      }
    },
    [repository, t]
  );

  return {
    handleEdit,
    handleDelete,
    handleAddCard,
    handleImportCard,
    handleUpdateDeck,
    handleCreateCard,
    deleteDialogOpen,
    deckToDelete,
    confirmDelete,
    cancelDelete,
    editDialogOpen,
    setEditDialogOpen,
    deckToEdit,
    addCardDialogOpen,
    setAddCardDialogOpen,
    deckToAddCard,
  };
}
