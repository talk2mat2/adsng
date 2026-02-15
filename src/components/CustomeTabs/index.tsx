import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

interface Route {
  key: string;
  title: string;
}

interface Props {
  routes: Route[];
  index: number;
  onIndexChange: (index: number) => void;
  renderScene: (routeKey: string) => React.ReactNode;
}

export const CustomTabView = ({
  routes,
  index,
  onIndexChange,
  renderScene,
}: Props) => {
  const translateX = useRef(new Animated.Value(0)).current;

  const switchTab = (i: number) => {
    onIndexChange(i);

    Animated.spring(translateX, {
      toValue: -i * width,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={{ flex: 1 }}>
      {/* TAB BAR */}
      <View style={styles.tabBar}>
        {routes.map((r, i) => {
          const isActive = i === index;
          return (
            <TouchableOpacity
              key={r.key}
              style={styles.tab}
              onPress={() => switchTab(i)}
            >
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {r.title}
              </Text>
              {isActive && <View style={styles.indicator} />}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* CONTENT */}
      <Animated.View
        style={{
          flexDirection: 'row',
          width: width * routes.length,
          transform: [{ translateX }],
        }}
      >
        {routes.map(r => (
          <View key={r.key} style={{ width }}>
            <View
              style={{
                flex: 1,
      
         
              }}
            >
              {renderScene(r.key)}
            </View>
          </View>
        ))}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    height: 50,
    backgroundColor: '#fff',
  },
  tab: {
    flex: 1,
    height:60,

    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 18,
    color: '#444',
    paddingBottom:8
  },
  activeTabText: {
    color: '#FF7801',
    fontWeight: '600',
  },
  indicator: {
    height: 3,
    backgroundColor: '#FF7801',
    width: '100%',
    marginTop: 4,
  },
});
