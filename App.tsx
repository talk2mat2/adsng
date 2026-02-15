/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PaperProvider } from 'react-native-paper';
import BootSplash from 'react-native-bootsplash';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Intro from './src/components/intro';
import { theme } from './src/theme';
import SignUp from './src/screens/signup';
import Join from './src/screens/join';
import Login from './src/screens/login';
import MainNav from './src/navigations/mainNav';
import FlashMessage from 'react-native-flash-message';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import AppUpdateChecker from './src/components/AppUpdate';
import { navigationRef } from './src/services/navigationservices';
import { useBusinessCategories } from './src/services';


function App() {
  const isDarkMode = useColorScheme() === 'dark';


  useEffect(() => {
    const init = async () => {
      // …do multiple sync or async tasks
    };

    init().finally(() => {
      // Wait 5 seconds before hiding
      setTimeout(async () => {
        await BootSplash.hide({ fade: true });
      }, 3000); // 5000 ms = 5 seconds
    });
  }, []);
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={theme}>
        <Provider store={store}>
          <SafeAreaProvider>
            {/* <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} /> */}
            <StatusBar
              barStyle="dark-content" // dark icons
              backgroundColor="#FFFFFF"
            />
            <AppContent />
            <FlashMessage position="top" />
          </SafeAreaProvider>
        </Provider>
      </PaperProvider>
    </QueryClientProvider>
  );
}

function AppContent() {
  const loadBusiness = useBusinessCategories();
  
  // console.log = () => {};
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* <NewAppScreen templateFileName="App.tsx" /> */}
      <AppUpdateChecker />
      <GestureHandlerRootView style={{ flex: 1 }}>
        <NavigationContainer ref={navigationRef}>
          <MainNav />
        </NavigationContainer>
      </GestureHandlerRootView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
