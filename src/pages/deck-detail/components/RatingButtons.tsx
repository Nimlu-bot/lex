import { Button } from 'BASE_UI/button';
import { Text } from 'BASE_UI/text';
import { View } from 'react-native';
import { Rating } from '@/lib/db/fsrs';

interface RatingButtonsProps {
  visible: boolean;
  onRate: (rating: Rating) => void;
}

export function RatingButtons({ visible, onRate }: RatingButtonsProps) {
  return (
    <View className="gap-3 pb-16" style={{ minHeight: 96 }}>
      {visible && (
        <>
          <Text className="text-sm text-muted-foreground text-center mb-2">
            How well did you know this?
          </Text>
          <View className="flex-row gap-4">
            <Button className="flex-1" onPress={() => onRate(Rating.Again)} variant="destructive">
              <Text>Again</Text>
            </Button>
            <Button className="flex-1" onPress={() => onRate(Rating.Hard)} variant="outline">
              <Text>Hard</Text>
            </Button>
            <Button className="flex-1" onPress={() => onRate(Rating.Good)} variant="secondary">
              <Text>Good</Text>
            </Button>
            <Button className="flex-1" onPress={() => onRate(Rating.Easy)} variant="default">
              <Text>Easy</Text>
            </Button>
          </View>
        </>
      )}
    </View>
  );
}
