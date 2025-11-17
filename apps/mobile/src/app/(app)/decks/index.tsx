import { View } from 'react-native';
import { Decks } from '@/pages/decks/components/Decks';

export default function DecksPage() {
  return (
    <View className="flex-1 pt-11">
      <Decks />
    </View>
  );
}
