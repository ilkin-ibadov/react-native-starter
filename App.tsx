/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import "./global.css"
import "./src/locales/index"
import { StatusBar, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Navigator from './src/stacks/Navigator';
import { useEffect } from "react";
import { useMMKVBoolean, useMMKVObject } from 'react-native-mmkv'
import { useTranslation } from 'react-i18next'
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';
import Loading from "./src/components/Loading"
import Onboarding from "./src/components/Onboarding"

function App() {
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useMMKVBoolean('isOnboardingCompleted');
  const { i18n } = useTranslation();
  const isDarkMode = useColorScheme() === 'dark';
  // @ts-ignore
  const [selectedLanguage, setSelectedLanguage] = useMMKVObject("selectedLanguage");

  useEffect(() => {
    // @ts-ignore
    selectedLanguage ? i18n.changeLanguage(selectedLanguage.value) : i18n.changeLanguage("az")
  }, [selectedLanguage])

  useEffect(() => {
    // 1️⃣ Request permissions
    async function requestPermission() {
    }

    requestPermission();

    // 3️⃣ Foreground message handler
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('📩 Foreground message received:', remoteMessage);

      // Show local notification
      await notifee.displayNotification({
        title: remoteMessage.notification?.title || 'Foreground Notification',
        body: remoteMessage.notification?.body || 'You have a new message!',
        android: {
          channelId: 'default',
          importance: AndroidImportance.HIGH,
        },
      });
    });

    return unsubscribe;
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {isOnboardingCompleted ? <AppContent /> : <Onboarding />}
    </SafeAreaProvider>
  );
}

const AppContent = () => {
  const [loading, setLoading] = useMMKVBoolean("loading")
  const insets = useSafeAreaInsets()

  return (
    <View style={{
      flex: 1,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      position: 'relative'
    }}>
      {loading ? <Loading /> : null}
      <Navigator />
    </View>
  )
}

export default App;
