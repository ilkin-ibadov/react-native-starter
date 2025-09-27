/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import "./global.css"
import "./src/locales/index"
import { StatusBar, useColorScheme, View, Text } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Navigator from './src/stacks/Navigator';
import { useEffect } from "react";
import { useMMKVObject } from 'react-native-mmkv'
import { useTranslation } from 'react-i18next'

function App() {
  const { i18n } = useTranslation();
  const isDarkMode = useColorScheme() === 'dark';
  const [selectedLanguage, setSelectedLanguage] = useMMKVObject("selectedLanguage");

  useEffect(() => {
    // @ts-ignore
    selectedLanguage.value && i18n.changeLanguage(selectedLanguage.value);
  }, [selectedLanguage])

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

const AppContent = () => {
  const insets = useSafeAreaInsets()

  return (
    <View style={{
      flex: 1,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
    }}>
      <Navigator />
    </View>
  )
}

export default App;
