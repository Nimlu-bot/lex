import { Stack } from 'expo-router';
import { CardDetail } from '@/pages/cards/components/CardDetail';

export default function CardDetailPage() {
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      <CardDetail />
    </>
  );
}
