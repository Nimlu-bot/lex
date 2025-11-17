import { Stack } from "expo-router";
import { useMemo } from "react";
import { useSession } from "~/lib/auth";

export default function CardLayout() {
	const { data: session } = useSession();
	const isSignedIn = !!session?.user;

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
