import { Text } from 'BASE_UI/text';
import { View } from 'react-native';

interface TrainingProgressProps {
  currentIndex: number;
  total: number;
}

export function TrainingProgress({ currentIndex, total }: TrainingProgressProps) {
  return (
    <View className="mb-4">
      <Text className="text-sm text-muted-foreground text-center">
        Card {currentIndex + 1} of {total}
      </Text>
      <View className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
        <View
          className="h-full bg-primary"
          style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
        />
      </View>
    </View>
  );
}
