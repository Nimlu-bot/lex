import { Text } from 'BASE_UI/text';
import { View } from 'react-native';
import type { Card } from '@/lib/db/schema';

interface TrainingViewProps {
  deckId: string;
  cards: Card[];
}

export function TrainingView({ deckId, cards }: TrainingViewProps) {
  return (
    <View className="flex-1 items-center justify-center p-6">
      <Text className="text-xl text-foreground">Training Session</Text>
      <Text className="text-muted-foreground mt-2">Training screen will be implemented here</Text>
    </View>
  );
}
