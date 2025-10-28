import { RadioGroup, RadioGroupItem } from 'BASE_UI/radio-group';
import { Text } from 'BASE_UI/text';
import { Pressable, View } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export const ThemeSelection = () => {
  const { selectedTheme, themes, handleThemeChange } = useTheme();

  return (
    <View className="flex-1 px-4">
      <RadioGroup onValueChange={handleThemeChange} value={selectedTheme}>
        {themes.map((theme) => (
          <Pressable
            className="flex-row items-center py-4 px-4 border-b border-border"
            key={theme.value}
            onPress={() => handleThemeChange(theme.value)}
          >
            <RadioGroupItem className="mr-4" value={theme.value} />
            <Text className="text-lg">{theme.label}</Text>
          </Pressable>
        ))}
      </RadioGroup>
    </View>
  );
};
