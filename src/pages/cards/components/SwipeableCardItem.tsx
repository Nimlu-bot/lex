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
import { Pencil, Trash2 } from 'lucide-react-native';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import type { Card } from '@/lib/db/schema';
import { useAllCards } from '../hooks/useAllCards';
import { SwipeAction } from './SwipeAction';

type Props = {
  card: Card;
  children: React.ReactNode;
  onSwiping?: (isSwiping: boolean) => void;
};

export function SwipeableCardItem({ card, children, onSwiping }: Props) {
  const { t } = useTranslation();
  const swipeableRef = useRef<Swipeable>(null);
  const { handleDeleteCard } = useAllCards();

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [cardToDelete, setCardToDelete] = useState<Card | null>(null);

  const handleSwipeBegin = () => {
    onSwiping?.(true);
  };

  const handleSwipeEnd = () => {
    // Keep the flag active briefly to prevent click after swipe
    setTimeout(() => {
      onSwiping?.(false);
    }, 100);
  };

  const handleEdit = (cardToEdit: Card) => {
    // Navigate to edit - could be a modal or navigation to detail page with edit mode
    // For now, navigate to detail page
    // TODO: Implement edit functionality if needed
    console.log('Edit card:', cardToEdit.id);
  };

  const handleDelete = (cardToDelete: Card) => {
    setCardToDelete(cardToDelete);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (cardToDelete) {
      try {
        await handleDeleteCard(cardToDelete.id);
        setDeleteDialogOpen(false);
        setCardToDelete(null);
      } catch (error) {
        console.error('Failed to delete card:', error);
      }
    }
  };

  const cancelDelete = () => {
    setDeleteDialogOpen(false);
    setCardToDelete(null);
  };

  const renderLeftActions = () => {
    return (
      <View className="flex-row">
        <SwipeAction
          color="bg-blue-500"
          icon={Pencil}
          label={t('cards.actions.edit')}
          onPress={() => {
            swipeableRef.current?.close();
            handleEdit(card);
          }}
        />
        <SwipeAction
          color="bg-red-500"
          icon={Trash2}
          label={t('cards.actions.delete')}
          onPress={() => {
            swipeableRef.current?.close();
            handleDelete(card);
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
        rightThreshold={40}
      >
        {children}
      </Swipeable>

      <Dialog onOpenChange={cancelDelete} open={deleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('cards.actions.deleteTitle')}</DialogTitle>
            <DialogDescription>
              {t('cards.actions.deleteConfirm', { front: cardToDelete?.front })}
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
    </View>
  );
}
