import { View } from 'react-native';
import { SignUpForm } from '@/common/components/sign-up-form';

export default function SignUpScreen() {
  return (
    <View className="flex-1 justify-center p-6">
      <SignUpForm />
    </View>
  );
}
