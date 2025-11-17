import { Card } from 'BASE_UI/card';
import { Text } from 'BASE_UI/text';
import { useTranslation } from 'react-i18next';
import type { TxKeyPath } from '@/i18n/utils';

type Props = {
  children: React.ReactNode;
  title?: TxKeyPath;
};

export const ItemsContainer = ({ children, title }: Props) => {
  const { t } = useTranslation();

  return (
    <>
      {title && <Text className="pb-2 pt-4 text-lg">{t(title)}</Text>}
      {<Card className="p-1">{children}</Card>}
    </>
  );
};
