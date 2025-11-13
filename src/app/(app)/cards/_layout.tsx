import { useAuth } from '@clerk/clerk-expo';
import { Stack } from 'expo-router';
import { useMemo } from 'react';

export default function CardLayout() {
  const { isSignedIn } = useAuth();

  const cardsScreenOptions = useMemo(() => {
    return {
      headerShadowVisible: false,
      headerTransparent: true,
      headerShown: false,
    };
  }, []);

  return (
    <Stack>
      <Stack.Protected guard={!!isSignedIn}>
        <Stack.Screen name="index" options={cardsScreenOptions} />
        <Stack.Screen name="cards/[id]" options={cardsScreenOptions} />
      </Stack.Protected>
    </Stack>
  );
}
