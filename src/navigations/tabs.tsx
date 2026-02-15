import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { scale } from 'react-native-size-matters';
import { theme as themeColor } from '../theme';

import HomeIcon from '../../assets/icons/home';

import WorkIcon from '../../assets/icons/business';
import ServiceIcon from '../../assets/icons/serviceIcon';
import OrdersIcon from '../../assets/icons/ordersIcon';
import CartIcon from '../../assets/icons/cartIcon';
import ProfileIcon from '../../assets/icons/profileIcon';


export default function TabsNav({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps): React.JSX.Element {
  const renderIcon = (name: string, isFocused: boolean) => {
    switch (name) {
      case 'Home':
        return <HomeIcon isFocused={isFocused} />;
      case 'Service':
        return <ServiceIcon isFocused={isFocused} />;
      case 'Orders':
        return <OrdersIcon isFocused={isFocused} />;
      case 'Cart':
        return <CartIcon isFocused={isFocused} />;
      case 'Profile':
        return <ProfileIcon isFocused={isFocused} />;

      default:
        return null;
    }
  };

  return (
    <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.25)', 'rgba(0,0,0,0.25)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        pointerEvents="none"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: scale(100),
          zIndex: 1,
        }}
      />

      {/* 🔹 Actual tab bar sitting ON TOP of the gradient */}
      <View
        style={{
          flexDirection: 'row',
          borderTopRightRadius: 30,
          borderTopLeftRadius: 30,
          height: scale(60),
          alignItems: 'center',
          paddingBottom: 8,
          paddingTop: 7,
          justifyContent: 'center',
          backgroundColor: themeColor.colors.background,
          zIndex: 2, // make sure tab is above the gradient

          // subtle shadow for depth
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.15,
          shadowRadius: 4,
          elevation: 8,
        }}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = options.title ?? route.name;
          const isFocused = state.index === index;
          const color = isFocused
            ? themeColor.colors.primary
            : themeColor.colors.subGray;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={index}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              style={{ flex: 1, padding: 5 }}
            >
              <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                <View
                  style={{
                    height: scale(24), // fixed height for all icons
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  {renderIcon(route.name, isFocused)}
                </View>
                <Text
                  style={{
                    color,
                    fontSize: scale(11),
                    fontWeight: 'bold',
                    marginTop: 3,
                    fontFamily: 'WorkSans',
                  }}
                >
                  {label}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
