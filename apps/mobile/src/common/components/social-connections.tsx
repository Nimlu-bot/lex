import { Button } from "BASE_UI/button";
import * as WebBrowser from "expo-web-browser";
import { useColorScheme } from "nativewind";
import * as React from "react";
import { Image, type ImageSourcePropType, Platform, View } from "react-native";
import { authClient } from "@/lib/auth";
import { cn } from "@/lib/ui/utils";

WebBrowser.maybeCompleteAuthSession();

type SocialProvider = "apple" | "google" | "github";

const SOCIAL_PROVIDERS: {
	type: SocialProvider;
	source: ImageSourcePropType;
	useTint?: boolean;
}[] = [
	{
		type: "apple",
		source: { uri: "https://img.clerk.com/static/apple.png?width=160" },
		useTint: true,
	},
	{
		type: "google",
		source: { uri: "https://img.clerk.com/static/google.png?width=160" },
		useTint: false,
	},
	{
		type: "github",
		source: { uri: "https://img.clerk.com/static/github.png?width=160" },
		useTint: true,
	},
];

export function SocialConnections() {
	useWarmUpBrowser();
	const { colorScheme } = useColorScheme();

	async function onSocialLoginPress(provider: SocialProvider) {
		try {
			const BACKEND_URL =
				process.env.EXPO_PUBLIC_BACKEND_URL || "http://localhost:4000";
			const callbackURL = `${BACKEND_URL}/api/auth/callback/${provider}`;

			// Open OAuth flow in browser
			const result = await WebBrowser.openAuthSessionAsync(
				`${BACKEND_URL}/api/auth/oauth/${provider}`,
				callbackURL,
			);

			if (result.type === "success") {
				// Parse the callback URL to extract session info if needed
				console.log("OAuth success:", result.url);
				// The session will be automatically set by Better Auth
				// You may need to refresh the session here
				await authClient.session.getSession();
			}
		} catch (err) {
			console.error("OAuth error:", err);
		}
	}

	return (
		<View className="gap-2 sm:flex-row sm:gap-3">
			{SOCIAL_PROVIDERS.map((provider) => {
				return (
					<Button
						className="sm:flex-1"
						key={provider.type}
						onPress={() => onSocialLoginPress(provider.type)}
						size="sm"
						variant="outline"
					>
						<Image
							className={cn(
								"size-4",
								provider.useTint && Platform.select({ web: "dark:invert" }),
							)}
							source={provider.source}
							tintColor={Platform.select({
								native: provider.useTint
									? colorScheme === "dark"
										? "white"
										: "black"
									: undefined,
							})}
						/>
					</Button>
				);
			})}
		</View>
	);
}

const useWarmUpBrowser = Platform.select({
	web: () => {},
	default: () => {
		React.useEffect(() => {
			// Preloads the browser for Android devices to reduce authentication load time
			void WebBrowser.warmUpAsync();
			return () => {
				void WebBrowser.coolDownAsync();
			};
		}, []);
	},
});
