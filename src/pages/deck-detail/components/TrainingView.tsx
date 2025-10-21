import { Text } from 'BASE_UI/text';
import { useState } from 'react';
import { View } from 'react-native';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import type { Rating } from '@/lib/db/fsrs';
import { getRepository } from '@/lib/db/repository';
import type { Card } from '@/lib/db/schema';
import { FlipCard } from './FlipCard';
import { RatingButtons } from './RatingButtons';
import { TrainingProgress } from './TrainingProgress';

interface TrainingViewProps {
  deckId: string;
  cards: Card[];
}

export function TrainingView({ cards }: TrainingViewProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const flipRotation = useSharedValue(0);

  const currentCard = cards[currentCardIndex];
  const repository = getRepository();

  // Reset flip state when moving to next card
  const resetCardState = () => {
    setIsFlipped(false);
    setShowButtons(false);
    flipRotation.value = 0;
  };

  const handleCardPress = () => {
    const newFlipValue = isFlipped ? 0 : 180;
    flipRotation.value = withTiming(newFlipValue, { duration: 300 });
    setIsFlipped(!isFlipped);

    // Show buttons once card has been flipped at least once
    if (!showButtons) {
      setShowButtons(true);
    }
  };

  const handleRating = async (rating: Rating) => {
    if (!currentCard) return;

    try {
      await repository.reviewCard(currentCard.id, rating);

      // Move to next card or finish
      if (currentCardIndex < cards.length - 1) {
        setCurrentCardIndex((prev) => prev + 1);
        resetCardState();
      } else {
        // Training session complete
        setCurrentCardIndex(-1);
        resetCardState();
      }
    } catch (error) {
      console.error('Error reviewing card:', error);
    }
  };

  if (!currentCard) {
    return (
      <View className="flex-1 items-center justify-center p-6">
        <Text className="text-xl text-foreground">No cards to review</Text>
        <Text className="text-muted-foreground mt-2">All cards have been reviewed for today!</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 p-6 gap-6">
      <TrainingProgress currentIndex={currentCardIndex} total={cards.length} />
      <FlipCard
        card={currentCard}
        flipRotation={flipRotation}
        isFlipped={isFlipped}
        onFlip={handleCardPress}
      />
      <RatingButtons onRate={handleRating} visible={showButtons} />
    </View>
  );
}
