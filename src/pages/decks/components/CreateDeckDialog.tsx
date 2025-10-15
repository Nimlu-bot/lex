import { Button } from 'BASE_UI/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from 'BASE_UI/dialog';
import { Input } from 'BASE_UI/input';
import { Label } from 'BASE_UI/label';
import { Text } from 'BASE_UI/text';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

type Props = {
  children: ReactNode;
  handleCreateDeck: (name: string, description?: string, color?: string) => Promise<unknown>;
};

const PRESET_COLORS = [
  '#3B82F6', // blue
  '#EF4444', // red
  '#10B981', // green
  '#F59E0B', // amber
  '#8B5CF6', // violet
  '#EC4899', // pink
  '#06B6D4', // cyan
  '#F97316', // orange
];

export function CreateDeckDialog({ children, handleCreateDeck }: Props) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim()) return;

    setLoading(true);
    try {
      await handleCreateDeck(name, description, selectedColor);
      setOpen(false);
      // Reset form
      setName('');
      setDescription('');
      setSelectedColor(PRESET_COLORS[0]);
    } catch (error) {
      console.error('Failed to create deck:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('decks.create_title')}</DialogTitle>
          <DialogDescription>{t('decks.dialog_description')}</DialogDescription>
        </DialogHeader>

        <View className="gap-4 py-4">
          {/* Name Field */}
          <View className="gap-2">
            <Label nativeID="name">{t('decks.deck_name')}</Label>
            <Input
              aria-labelledby="name"
              autoFocus
              onChangeText={setName}
              placeholder={t('decks.name_placeholder')}
              value={name}
            />
          </View>

          {/* Description Field */}
          <View className="gap-2">
            <Label nativeID="description">{t('decks.description')}</Label>
            <Input
              aria-labelledby="description"
              className="h-auto min-h-[60px]"
              multiline
              numberOfLines={2}
              onChangeText={setDescription}
              placeholder={t('decks.description_placeholder')}
              value={description}
            />
          </View>

          {/* Color Picker */}
          <View className="gap-2">
            <Label>{t('decks.color')}</Label>
            <View className="flex-row flex-wrap gap-3">
              {PRESET_COLORS.map((color) => (
                <Button
                  className={`h-5 w-5 rounded-full ${
                    selectedColor === color ? 'ring-2 ring-ring ring-offset-2' : ''
                  }`}
                  key={color}
                  onPress={() => setSelectedColor(color)}
                  size="icon"
                  style={{ backgroundColor: color }}
                  variant="ghost"
                />
              ))}
            </View>
          </View>
        </View>

        <DialogFooter>
          <DialogClose asChild>
            <Button disabled={loading} variant="outline">
              <Text>{t('decks.dialog_cancel')}</Text>
            </Button>
          </DialogClose>
          <Button disabled={!name.trim() || loading} onPress={handleSubmit}>
            <Text>{loading ? t('decks.creating') : t('decks.create_button')}</Text>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
