import { Icon } from 'BASE_UI/icon';
import { type RelativePathString, useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { Pressable } from 'react-native';

type Props = {
  backPath?: RelativePathString;
};

export default function HeaderBack({ backPath }: Props) {
  const router = useRouter();

  return (
    <Pressable
      className="mx-4"
      onPress={backPath ? () => router.push(backPath) : () => router.back()}
    >
      <Icon as={ArrowLeft} className="text-foreground" size={24} />
    </Pressable>
  );
}
