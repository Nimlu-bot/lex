import { Icon } from 'BASE_UI/icon';
import { Text } from 'BASE_UI/text';
import type { LucideIcon } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

type SwipeActionProps = {
  icon: LucideIcon;
  label: string;
  color: string;
  onPress: () => void;
};

export function SwipeAction({ icon, label, color, onPress }: SwipeActionProps) {
  return (
    <Pressable className={`${color} flex-1 items-center justify-center px-6`} onPress={onPress}>
      <View className="items-center">
        <Icon as={icon} color="#FFFFFF" size={24} />
        <Text className="text-white mt-1 text-xs font-medium whitespace-nowrap">{label}</Text>
      </View>
    </Pressable>
  );
}
