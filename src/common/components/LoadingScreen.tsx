import { Text } from 'BASE_UI/text';
import type { ReactNode } from 'react';
import { ActivityIndicator, View } from 'react-native';

type Props = {
  text?: string;
  children?: ReactNode;
};

export function LoadingScreen({ text = 'Loading...', children }: Props) {
  return (
    <View className="flex-1 items-center justify-center">
      <ActivityIndicator size="large" />
      {children ? (
        <View className="mt-4">{children}</View>
      ) : (
        <Text className="mt-4 text-muted-foreground">{text}</Text>
      )}
    </View>
  );
}
