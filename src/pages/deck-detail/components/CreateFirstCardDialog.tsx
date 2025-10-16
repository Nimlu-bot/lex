import { Button } from 'BASE_UI/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from 'BASE_UI/dialog';
import { Input } from 'BASE_UI/input';
import { Label } from 'BASE_UI/label';
import { Text } from 'BASE_UI/text';
import { Textarea } from 'BASE_UI/textarea';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Toast from 'react-native-toast-message';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateCard: (front: string, back: string) => Promise<void>;
}

export function CreateFirstCardDialog({ open, onOpenChange, onCreateCard }: Props) {
  const { t } = useTranslation();
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!front.trim() || !back.trim()) {
      return;
    }

    setLoading(true);
    try {
      await onCreateCard(front, back);
      setFront('');
      setBack('');
      Toast.show({
        type: 'success',
        text1: t('decks.card.success_message'),
        position: 'top',
      });
    } catch (error) {
      console.error('Failed to create card:', error);
      Toast.show({
        type: 'error',
        text1: t('decks.card.error_message'),
        text2: t('decks.card.error_details'),
        position: 'top',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="w-full max-w-md">
        <DialogHeader>
          <DialogTitle>{t('decks.card.create_first_title')}</DialogTitle>
          <DialogDescription>{t('decks.card.create_first_description')}</DialogDescription>
        </DialogHeader>

        <View className="gap-4 py-4">
          <View className="gap-2">
            <Label nativeID="front">{t('decks.card.front_label')}</Label>
            <Input
              aria-labelledby="front"
              onChangeText={setFront}
              placeholder={t('decks.card.front_placeholder')}
              value={front}
            />
          </View>

          <View className="gap-2">
            <Label nativeID="back">{t('decks.card.back_label')}</Label>
            <Textarea
              aria-labelledby="back"
              numberOfLines={4}
              onChangeText={setBack}
              placeholder={t('decks.card.back_placeholder')}
              value={back}
            />
          </View>
        </View>

        <DialogFooter>
          <Button disabled={loading} onPress={() => onOpenChange(false)} variant="ghost">
            <Text>{t('decks.card.cancel')}</Text>
          </Button>
          <Button disabled={!front.trim() || !back.trim() || loading} onPress={handleCreate}>
            <Text>{loading ? t('decks.card.creating') : t('decks.card.create_button')}</Text>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
