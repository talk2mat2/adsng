import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignUp from '../screens/signup';
import Login from '../screens/login';
import Intro from '../components/intro';
import HomeNav from './homeNavs';
import { useCurrentUser } from '../hooks/useCurrentUser';

import Logout from '../screens/logout';

import { useReferrer } from '../hooks/useReferer';
import Settings from '../screens/Settings';

const Stack = createNativeStackNavigator();

const MainNav: React.FC = () => {
  const { isLoggedIn } = useCurrentUser();
  useReferrer();

  return (
    <Stack.Navigator
      initialRouteName="Intro"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Intro" component={Intro} />
      <Stack.Screen name="Signup" component={SignUp} />
      {!isLoggedIn && <Stack.Screen name="Login" component={Login} />}
      <Stack.Screen name="Logout" component={Logout} />
      <Stack.Screen name="HomeNav" component={HomeNav} />
    </Stack.Navigator>
  );
};

export default MainNav;
