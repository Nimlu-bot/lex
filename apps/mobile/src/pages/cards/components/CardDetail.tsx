import { Badge } from 'BASE_UI/badge';
import { Button } from 'BASE_UI/button';
import { Card as CardContainer } from 'BASE_UI/card';
import { Icon } from 'BASE_UI/icon';
import { Text } from 'BASE_UI/text';
import { router } from 'expo-router';
import { Edit, Trash2 } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import HeaderBack from '@/common/components/HeaderBack';
import { LoadingScreen } from '@/common/components/LoadingScreen';
import { useCardDetail } from '../hooks/useCardDetail';

export function CardDetail() {
  const { t } = useTranslation();
  const { card, cardDecks, loading, deleteCard } = useCardDetail();

  if (loading) {
    return <LoadingScreen text="Loading card..." />;
  }

  if (!card) {
    return (
      <View className="flex-1 items-center justify-center p-8">
        <Text className="text-muted-foreground text-center text-lg">{t('cards.notFound')}</Text>
      </View>
    );
  }

  const handleDelete = async () => {
    try {
      await deleteCard();
      router.back();
    } catch (error) {
      console.error('Failed to delete card:', error);
    }
  };

  const handleEdit = () => {
    // TODO: Implement edit functionality
    console.log('Edit card:', card.id);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const isDue = new Date(card.due) <= new Date();

  return (
    <View className="flex-1">
      <View className="flex-row items-center p-4 border-b border-border">
        <HeaderBack />
        <Text className="text-foreground text-lg font-semibold ml-4">
          {t('cards.detail.title')}
        </Text>
      </View>

      <ScrollView className="flex-1 p-4">
        {/* Card Content */}
        <CardContainer className="mb-6">
          <View className="p-6">
            {/* Front */}
            <View className="mb-6">
              <Text className="text-muted-foreground text-sm mb-2">{t('cards.front')}</Text>
              <Text className="text-foreground text-xl font-semibold">{card.front}</Text>
            </View>

            {/* Back */}
            <View className="mb-6">
              <Text className="text-muted-foreground text-sm mb-2">{t('cards.back')}</Text>
              <Text className="text-foreground text-base">{card.back}</Text>
            </View>

            {/* Additional Information */}
            {card.context && (
              <View className="mb-4">
                <Text className="text-muted-foreground text-sm mb-2">{t('cards.context')}</Text>
                <Text className="text-foreground text-base">{card.context}</Text>
              </View>
            )}

            {card.pronunciation && (
              <View className="mb-4">
                <Text className="text-muted-foreground text-sm mb-2">
                  {t('cards.pronunciation')}
                </Text>
                <Text className="text-foreground text-base">{card.pronunciation}</Text>
              </View>
            )}

            {card.partOfSpeech && (
              <View className="mb-4">
                <Text className="text-muted-foreground text-sm mb-2">
                  {t('cards.partOfSpeech')}
                </Text>
                <Text className="text-foreground text-base">{card.partOfSpeech}</Text>
              </View>
            )}
          </View>
        </CardContainer>

        {/* Decks */}
        {cardDecks.length > 0 && (
          <CardContainer className="mb-6">
            <View className="p-6">
              <Text className="text-muted-foreground text-sm mb-3">{t('cards.decks')}</Text>
              <View className="flex-row flex-wrap gap-2">
                {cardDecks.map((deck) => (
                  <Badge key={deck.id} variant="outline">
                    <View className="flex-row items-center gap-2">
                      <View
                        className="size-3 rounded-full"
                        style={{ backgroundColor: deck.color || '#3B82F6' }}
                      />
                      <Text className="text-sm">{deck.name}</Text>
                    </View>
                  </Badge>
                ))}
              </View>
            </View>
          </CardContainer>
        )}

        {/* FSRS Information */}
        <CardContainer className="mb-6">
          <View className="p-6">
            <Text className="text-muted-foreground text-sm mb-3">{t('cards.fsrs.title')}</Text>
            <View className="space-y-2">
              <View className="flex-row justify-between items-center">
                <Text className="text-muted-foreground text-sm">{t('cards.fsrs.due')}</Text>
                <View className="flex-row items-center gap-2">
                  <Text className="text-foreground text-sm">{formatDate(card.due)}</Text>
                  {isDue && (
                    <Badge variant="default">
                      <Text className="text-xs">{t('cards.fsrs.dueNow')}</Text>
                    </Badge>
                  )}
                </View>
              </View>

              <View className="flex-row justify-between items-center">
                <Text className="text-muted-foreground text-sm">{t('cards.fsrs.reviews')}</Text>
                <Text className="text-foreground text-sm">{card.reps}</Text>
              </View>

              <View className="flex-row justify-between items-center">
                <Text className="text-muted-foreground text-sm">{t('cards.fsrs.lapses')}</Text>
                <Text className="text-foreground text-sm">{card.lapses}</Text>
              </View>

              <View className="flex-row justify-between items-center">
                <Text className="text-muted-foreground text-sm">{t('cards.fsrs.difficulty')}</Text>
                <Text className="text-foreground text-sm">{card.difficulty_fsrs.toFixed(2)}</Text>
              </View>

              <View className="flex-row justify-between items-center">
                <Text className="text-muted-foreground text-sm">{t('cards.fsrs.stability')}</Text>
                <Text className="text-foreground text-sm">{card.stability.toFixed(2)}</Text>
              </View>
            </View>
          </View>
        </CardContainer>

        {/* Metadata */}
        <CardContainer className="mb-6">
          <View className="p-6">
            <Text className="text-muted-foreground text-sm mb-3">{t('cards.metadata')}</Text>
            <View className="space-y-2">
              <View className="flex-row justify-between items-center">
                <Text className="text-muted-foreground text-sm">{t('cards.created')}</Text>
                <Text className="text-foreground text-sm">{formatDate(card.createdAt)}</Text>
              </View>

              <View className="flex-row justify-between items-center">
                <Text className="text-muted-foreground text-sm">{t('cards.updated')}</Text>
                <Text className="text-foreground text-sm">{formatDate(card.updatedAt)}</Text>
              </View>

              {card.last_review && (
                <View className="flex-row justify-between items-center">
                  <Text className="text-muted-foreground text-sm">{t('cards.lastReview')}</Text>
                  <Text className="text-foreground text-sm">{formatDate(card.last_review)}</Text>
                </View>
              )}
            </View>
          </View>
        </CardContainer>
      </ScrollView>

      {/* Action Buttons */}
      <View className="p-4 border-t border-border">
        <View className="flex-row gap-3">
          <Button className="flex-1" onPress={handleEdit} variant="outline">
            <Icon as={Edit} size={16} />
            <Text className="ml-2">{t('cards.actions.edit')}</Text>
          </Button>

          <Button className="flex-1" onPress={handleDelete} variant="destructive">
            <Icon as={Trash2} size={16} />
            <Text className="ml-2">{t('cards.actions.delete')}</Text>
          </Button>
        </View>
      </View>
    </View>
  );
}
