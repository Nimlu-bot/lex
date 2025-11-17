import { ScrollView, View } from 'react-native';
import { LoadingScreen } from '@/common/components/LoadingScreen';
import { useAllCards } from '../hooks/useAllCards';
import { CardItem } from './CardItem';
import { NoCards } from './NoCards';

export function Cards() {
  const { cards, loading } = useAllCards();

  if (loading) {
    return <LoadingScreen text="Loading cards..." />;
  }

  return (
    <ScrollView className="flex-1 p-2">
      {!cards || cards.length === 0 ? (
        <NoCards />
      ) : (
        <View className="gap-4">
          {cards.map((card) => (
            <CardItem card={card} key={card.id} />
          ))}
        </View>
      )}
    </ScrollView>
  );
}
