import { Text } from 'BASE_UI/text';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, { interpolate, type SharedValue, useAnimatedStyle } from 'react-native-reanimated';
import type { Card } from '@/lib/db/schema';

interface FlipCardProps {
  card: Card;
  isFlipped: boolean;
  onFlip: () => void;
  flipRotation: SharedValue<number>;
}

export function FlipCard({ card, onFlip, flipRotation }: FlipCardProps) {
  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipRotation.value, [0, 180], [0, 180]);
    const opacity = interpolate(flipRotation.value, [0, 90, 90, 180], [1, 1, 0, 0]);

    return {
      transform: [{ rotateY: `${rotateY}deg` }],
      opacity,
      backfaceVisibility: 'hidden' as const,
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipRotation.value, [0, 180], [180, 360]);
    const opacity = interpolate(flipRotation.value, [0, 90, 90, 180], [0, 0, 1, 1]);

    return {
      transform: [{ rotateY: `${rotateY}deg` }],
      opacity,
      backfaceVisibility: 'hidden' as const,
    };
  });

  return (
    <View className="flex-1 items-center justify-start">
      <Pressable className="w-full max-w-md" onPress={onFlip}>
        <View className="relative h-80">
          {/* Front of card */}
          <Animated.View
            className="absolute inset-0 bg-card border-2 border-border rounded-2xl shadow-lg"
            style={[frontAnimatedStyle]}
          >
            <ScrollView
              className="flex-1 p-8"
              contentContainerClassName="items-center justify-center min-h-full"
              showsVerticalScrollIndicator={true}
            >
              <Text className="text-3xl text-foreground text-center font-semibold">
                {card.front}
              </Text>
              {card.pronunciation ? (
                <Text className="text-lg text-muted-foreground mt-4 text-center">
                  [{card.pronunciation}]
                </Text>
              ) : null}
              <Text className="text-sm text-muted-foreground mt-8">Tap to flip</Text>
            </ScrollView>
          </Animated.View>

          {/* Back of card */}
          <Animated.View
            className="absolute inset-0 bg-card border-2 border-primary rounded-2xl shadow-lg"
            style={[backAnimatedStyle]}
          >
            <ScrollView
              className="flex-1 p-8"
              contentContainerClassName="items-center justify-center min-h-full"
              showsVerticalScrollIndicator={true}
            >
              <Text className="text-2xl text-foreground text-center font-semibold">
                {card.back}
              </Text>
              {card.context ? (
                <Text className="text-base text-muted-foreground mt-4 text-center italic">
                  "{card.context}"
                </Text>
              ) : null}
              {card.partOfSpeech ? (
                <Text className="text-sm text-muted-foreground mt-4">{card.partOfSpeech}</Text>
              ) : null}
              <Text className="text-sm text-muted-foreground mt-8">Tap to flip</Text>
            </ScrollView>
          </Animated.View>
        </View>
      </Pressable>
    </View>
  );
}
