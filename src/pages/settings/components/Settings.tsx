import { Icon } from 'BASE_UI/icon';
import { useAuth } from '@clerk/clerk-expo';
import { Github, Globe, GlobeLock, LogOutIcon, Share } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';
import { Item } from './Item';
import { ItemsContainer } from './ItemsContainer';
import { LanguageItem } from './LanguageItem';
import { ThemeItem } from './ThemeItem';

export function Settings() {
  const { signOut } = useAuth();

  return (
    <>
      {/* <FocusAwareStatusBar /> */}

      <ScrollView>
        <View className="flex-1 px-4 ">
          <ItemsContainer title="settings.generale">
            <LanguageItem />
            <ThemeItem />
          </ItemsContainer>

          <ItemsContainer title="settings.about">
            <Item text="settings.app_name" value="lexoria" />
            {/* <Item text="settings.version" value={Env.VERSION} /> */}
          </ItemsContainer>

          <ItemsContainer title="settings.support_us">
            <Item icon={<Icon as={Share} />} onPress={() => {}} text="settings.share" />
            {/* <Item icon={<Rate color={iconColor} />} onPress={() => {}} text="settings.rate" />
            <Item icon={<Support color={iconColor} />} onPress={() => {}} text="settings.support" /> */}
          </ItemsContainer>

          <ItemsContainer title="settings.links">
            <Item icon={<Icon as={GlobeLock} />} onPress={() => {}} text="settings.privacy" />
            <Item icon={<Icon as={Globe} />} onPress={() => {}} text="settings.terms" />
            <Item icon={<Icon as={Github} />} onPress={() => {}} text="settings.github" />
            {/* <Item icon={<Website color={iconColor} />} onPress={() => {}} text="settings.website" /> */}
          </ItemsContainer>

          <View className="my-8">
            <ItemsContainer>
              <Item icon={<Icon as={LogOutIcon} />} onPress={signOut} text="settings.logout" />
            </ItemsContainer>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
