import { useAuth } from '@clerk/clerk-expo';
import { Stack } from 'expo-router';
import { useMemo } from 'react';

export default function Layout() {
  const { isSignedIn } = useAuth();

  const desksScreenOptions = useMemo(() => {
    return {
      headerShadowVisible: false,
      headerTransparent: true,
      headerShown: false,
    };
  }, []);

  return (
    <Stack>
      <Stack.Protected guard={!!isSignedIn}>
        <Stack.Screen name="index" options={desksScreenOptions} />
        <Stack.Screen name="decks/[id]" options={desksScreenOptions} />
      </Stack.Protected>
    </Stack>
  );
}
