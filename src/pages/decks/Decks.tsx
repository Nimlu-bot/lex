import { ScrollView, View } from 'react-native';
import { LoadingScreen } from '@/common/components/LoadingScreen';
import { CreateDeckDialog } from './components/CreateDeckDialog';
import { DeckCard } from './DeckCard';
import { useDecks } from './hooks/useDecks';
import { NewDeckButton } from './NewDeckButton';
import { NoDecks } from './NoDecks';

export function Decks() {
  const { decks, handleCreateDeck, loading } = useDecks();

  if (loading) {
    return <LoadingScreen text="Loading decks..." />;
  }

  return (
    <ScrollView className="flex-1 p-2">
      <View className="mb-6 flex-row items-center justify-end gap-2">
        <CreateDeckDialog handleCreateDeck={handleCreateDeck}>
          <NewDeckButton />
        </CreateDeckDialog>
      </View>
      {!decks || decks.length === 0 ? (
        <NoDecks handleCreateDeck={handleCreateDeck} />
      ) : (
        <View className="gap-4">
          {decks.map((deck) => (
            <DeckCard deck={deck} key={deck.id} />
          ))}
        </View>
      )}
    </ScrollView>
  );
}
