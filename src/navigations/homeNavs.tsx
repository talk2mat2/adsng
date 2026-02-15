import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Tabs from './tabs';
import Home from '../screens/Home';
const Tab = createBottomTabNavigator();
const HomeNav: React.FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: false }}
      tabBar={props => <Tabs {...props} />}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Service" component={Home} />
      <Tab.Screen name="Orders" component={Home} />
      <Tab.Screen name="Cart" component={Home} />
      <Tab.Screen name="Profile" component={Home} />
    </Tab.Navigator>
  );
};

export default HomeNav;
