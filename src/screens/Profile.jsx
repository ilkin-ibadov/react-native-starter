import { Text, Platform, TouchableOpacity, View, Image } from 'react-native'
import { useMMKVBoolean } from 'react-native-mmkv';
import StyledView from '../components/StyledView';
import { request, PERMISSIONS } from 'react-native-permissions';
import { useEffect, useState } from 'react';
import { launchImageLibrary } from 'react-native-image-picker';
import {useTranslation} from 'react-i18next';
import LanguageSelect from '../components/LanguageSelect';  

const Profile = () => {
  const { t } = useTranslation();
  const [filePath, setFilePath] = useState("");
  const os = Platform.OS;
  const [isAuthenticated, setIsAuthenticated] = useMMKVBoolean('isAuthenticated');

  const handleProfilePictureSelect = () => {
    const permission = os === 'ios' ? PERMISSIONS.IOS.PHOTO_LIBRARY : PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
    request(permission).then((result) => {
      console.log('Permission result:', result);
      if (result === 'granted') {
        launchImageLibrary(
          {
            mediaType: 'photo',
            // includeBase64: true,
          },
          response => {
            if (!response.didCancel && !response.error) {
              console.log(response.assets[0].uri)
              setFilePath(response.assets[0].uri);
            }
          },
        )
      } else {
        console.log('Permission denied');
        // Handle the case when permission is denied
      }
    }
    ).catch((error) => {
      console.error('Permission request error:', error);
    });
  }

  return (
    <StyledView>
      <View className={`justify-center items-center`}>
        <View className='w-full items-end p-5'>
           <LanguageSelect/>
        </View>
        <TouchableOpacity onPress={handleProfilePictureSelect} className='size-[100px] border-[1px] border-zinc-300 rounded-full justify-center items-center overflow-hidden'>
          <Image
            source={{ uri: filePath || "https://thumbs.dreamstime.com/b/default-avatar-profile-icon-social-media-user-vector-image-icon-default-avatar-profile-icon-social-media-user-vector-image-209162840.jpg" }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="stretch"
          />
        </TouchableOpacity>

        <Text className='text-white mt-5 text-2xl'>{t("hello")}</Text>

        <TouchableOpacity className='w-full bg-red-600 px-5 py-2.5 mt-5' onPress={() => {
          setIsAuthenticated(false);
        }}>
          <Text className='text-white text-xl font-medium text-center'>
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    </StyledView>
  )
}

export default Profile
