import { Button } from 'BASE_UI/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from 'BASE_UI/dialog';
import { Text } from 'BASE_UI/text';
import { Download, Pencil, Plus, Trash2 } from 'lucide-react-native';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import type { Deck } from '@/lib/db/schema';
import { CreateFirstCardDialog } from '@/pages/deck-detail/components';
import { useDeckCardActions } from '../hooks/useDeckCardActions';
import { DeckDialog } from './CreateDeckDialog';
import { SwipeAction } from './SwipeAction';

type Props = {
  deck: Deck;
  children: React.ReactNode;
  onSwiping?: (isSwiping: boolean) => void;
};

export function SwipeableDeckCard({ deck, children, onSwiping }: Props) {
  const { t } = useTranslation();
  const swipeableRef = useRef<Swipeable>(null);
  const {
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
  } = useDeckCardActions();

  const handleSwipeBegin = () => {
    onSwiping?.(true);
  };

  const handleSwipeEnd = () => {
    // Keep the flag active briefly to prevent click after swipe
    setTimeout(() => {
      onSwiping?.(false);
    }, 100);
  };

  const renderLeftActions = () => {
    return (
      <View className="flex-row">
        <SwipeAction
          color="bg-blue-500"
          icon={Pencil}
          label={t('decks.actions.edit')}
          onPress={() => {
            swipeableRef.current?.close();
            handleEdit(deck);
          }}
        />
        <SwipeAction
          color="bg-red-500"
          icon={Trash2}
          label={t('decks.actions.delete')}
          onPress={() => {
            swipeableRef.current?.close();
            handleDelete(deck);
          }}
        />
      </View>
    );
  };

  const renderRightActions = () => {
    return (
      <View className="flex-row">
        <SwipeAction
          color="bg-green-500"
          icon={Plus}
          label={t('decks.actions.addCard')}
          onPress={() => {
            swipeableRef.current?.close();
            handleAddCard(deck);
          }}
        />
        <SwipeAction
          color="bg-purple-500"
          icon={Download}
          label={t('decks.actions.importCard')}
          onPress={() => {
            swipeableRef.current?.close();
            handleImportCard(deck);
          }}
        />
      </View>
    );
  };

  return (
    <View>
      <Swipeable
        leftThreshold={40}
        onSwipeableClose={handleSwipeEnd}
        onSwipeableWillOpen={handleSwipeBegin}
        overshootLeft={false}
        overshootRight={false}
        ref={swipeableRef}
        renderLeftActions={renderLeftActions}
        renderRightActions={renderRightActions}
        rightThreshold={40}
      >
        {children}
      </Swipeable>

      <DeckDialog
        deck={deckToEdit}
        handleUpdateDeck={handleUpdateDeck}
        onOpenChange={setEditDialogOpen}
        open={editDialogOpen}
      />

      <Dialog onOpenChange={cancelDelete} open={deleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('decks.actions.deleteTitle')}</DialogTitle>
            <DialogDescription>
              {t('decks.actions.deleteConfirm', { name: deckToDelete?.name })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button onPress={cancelDelete} variant="outline">
                <Text>{t('common.cancel')}</Text>
              </Button>
            </DialogClose>
            <Button onPress={confirmDelete} variant="destructive">
              <Text>{t('common.delete')}</Text>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <CreateFirstCardDialog
        onCreateCard={handleCreateCard}
        onOpenChange={setAddCardDialogOpen}
        open={addCardDialogOpen}
      />
    </View>
  );
}
