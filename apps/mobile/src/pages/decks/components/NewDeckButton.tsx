import { Button } from 'BASE_UI/button';
import { Text } from 'BASE_UI/text';
import { Plus } from 'lucide-react-native';
import type { ComponentPropsWithoutRef } from 'react';
import { useTranslation } from 'react-i18next';

type Props = ComponentPropsWithoutRef<typeof Button>;

export function NewDeckButton(props: Props) {
  const { t } = useTranslation();
  return (
    <Button {...props} className="flex-row items-center gap-2" size="sm" variant="outline">
      <Plus className="text-primary" size={16} />
      <Text className="font-medium text-primary">{t('decks.new_deck')}</Text>
    </Button>
  );
}
