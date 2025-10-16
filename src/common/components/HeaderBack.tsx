import { Icon } from 'BASE_UI/icon';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { Pressable } from 'react-native';

export default function HeaderBack() {
  const router = useRouter();

  return (
    <Pressable className="mx-4" onPress={() => router.back()}>
      <Icon as={ArrowLeft} className="text-foreground" size={24} />
    </Pressable>
  );
}
