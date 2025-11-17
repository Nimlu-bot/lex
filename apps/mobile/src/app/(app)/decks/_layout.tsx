import { Stack } from "expo-router";
import { useMemo } from "react";
import { useSession } from "@/lib/auth";

export default function Layout() {
	const { data: session } = useSession();
	const isSignedIn = !!session?.user;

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
