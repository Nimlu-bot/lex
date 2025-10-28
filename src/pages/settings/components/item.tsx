import { Icon } from 'BASE_UI/icon';
import { Text } from 'BASE_UI/text';
import { ArrowRight } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import type { TxKeyPath } from '@/i18n/utils';

type ItemProps = {
  text: TxKeyPath;
  value?: string;
  onPress?: () => void;
  icon?: React.ReactNode;
};

export const Item = ({ text, value, icon, onPress }: ItemProps) => {
  const { t } = useTranslation();

  const isPressable = onPress !== undefined;

  return (
    <Pressable
      className="flex-1 flex-row items-center justify-between px-4 py-2"
      onPress={onPress}
      pointerEvents={isPressable ? 'auto' : 'none'}
    >
      <View className="flex-row items-center">
        {icon && <View className="pr-2">{icon}</View>}
        <Text>{t(text)}</Text>
      </View>
      <View className="flex-row items-center">
        <Text className="">{value}</Text>
        {isPressable && (
          <View className="pl-2">
            <Icon as={ArrowRight} />
          </View>
        )}
      </View>
    </Pressable>
  );
};
