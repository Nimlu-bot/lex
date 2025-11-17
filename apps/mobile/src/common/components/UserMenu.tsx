import { Avatar, AvatarFallback, AvatarImage } from "BASE_UI/avatar";
import { Button } from "BASE_UI/button";
import { Icon } from "BASE_UI/icon";
import { Popover, PopoverContent, PopoverTrigger } from "BASE_UI/popover";
import { Text } from "BASE_UI/text";
import type { TriggerRef } from "@rn-primitives/popover";
import { LogOutIcon, PlusIcon, SettingsIcon } from "lucide-react-native";
import * as React from "react";
import { View } from "react-native";
import { signOut, useSession } from "@/lib/auth";

export function UserMenu() {
	const { data: session } = useSession();
	const user = session?.user;
	const popoverTriggerRef = React.useRef<TriggerRef>(null);

	async function onSignOut() {
		popoverTriggerRef.current?.close();
		await signOut();
	}

	return (
		<Popover>
			<PopoverTrigger asChild ref={popoverTriggerRef}>
				<Button className="size-8 rounded-full" size="icon" variant="ghost">
					<UserAvatar />
				</Button>
			</PopoverTrigger>
			<PopoverContent align="end" className="w-80 p-0" side="bottom">
				<View className="gap-3 border-b border-border p-3">
					<View className="flex-row items-center gap-3">
						<UserAvatar className="size-10" />
						<View className="flex-1">
							<Text className="font-medium leading-5">
								{user?.name || user?.email}
							</Text>
							{user?.name ? (
								<Text className="text-sm font-normal leading-4 text-muted-foreground">
									{user?.email}
								</Text>
							) : null}
						</View>
					</View>
					<View className="flex-row flex-wrap gap-3 py-0.5">
						<Button
							onPress={() => {
								// TODO: Navigate to account settings screen
							}}
							size="sm"
							variant="outline"
						>
							<Icon as={SettingsIcon} className="size-4" />
							<Text>Manage Account</Text>
						</Button>
						<Button
							className="flex-1"
							onPress={onSignOut}
							size="sm"
							variant="outline"
						>
							<Icon as={LogOutIcon} className="size-4" />
							<Text>Sign Out</Text>
						</Button>
					</View>
				</View>
				<Button
					className="h-16 justify-start gap-3 rounded-none rounded-b-md px-3 sm:h-14"
					onPress={() => {
						// TODO: Navigate to add account screen
					}}
					size="lg"
					variant="ghost"
				>
					<View className="size-10 items-center justify-center">
						<View className="size-7 items-center justify-center rounded-full border border-dashed border-border bg-muted/50">
							<Icon as={PlusIcon} className="size-5" />
						</View>
					</View>
					<Text>Add account</Text>
				</Button>
			</PopoverContent>
		</Popover>
	);
}

function UserAvatar(props: Omit<React.ComponentProps<typeof Avatar>, "alt">) {
	const { data: session } = useSession();
	const user = session?.user;

	const { initials, imageSource, userName } = React.useMemo(() => {
		const userName = user?.name || user?.email || "Unknown";
		const initials = userName
			.split(" ")
			.map((name) => name[0])
			.join("")
			.toUpperCase();

		const imageSource = user?.image ? { uri: user.image } : undefined;
		return { initials, imageSource, userName };
	}, [user?.image, user?.name, user?.email]);

	return (
		<Avatar alt={`${userName}'s avatar`} {...props}>
			<AvatarImage source={imageSource} />
			<AvatarFallback>
				<Text>{initials}</Text>
			</AvatarFallback>
		</Avatar>
	);
}
