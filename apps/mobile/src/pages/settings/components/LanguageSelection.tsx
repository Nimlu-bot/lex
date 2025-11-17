import { RadioGroup, RadioGroupItem } from 'BASE_UI/radio-group';
import { Text } from 'BASE_UI/text';
import { Pressable, View } from 'react-native';
import { useLanguage } from '../hooks/useLanguage';

export const LanguageSelection = () => {
  const { currentLanguage, languages, handleLanguageChange } = useLanguage();

  return (
    <View className="flex-1 px-4">
      <RadioGroup onValueChange={handleLanguageChange} value={currentLanguage}>
        {languages.map((lang) => (
          <Pressable
            className="flex-row items-center py-4 px-4 border-b border-border"
            key={lang.value}
            onPress={() => handleLanguageChange(lang.value)}
          >
            <RadioGroupItem className="mr-4" value={lang.value} />
            <Text className="text-lg">{lang.label}</Text>
          </Pressable>
        ))}
      </RadioGroup>
    </View>
  );
};
