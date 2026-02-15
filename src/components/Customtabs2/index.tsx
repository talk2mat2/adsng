import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { scale } from 'react-native-size-matters';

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
  const tabScrollRef = useRef<ScrollView>(null);

  const TAB_WIDTH = 120;

  // const switchTab = (i: number) => {
  //   if (i < 0 || i >= routes.length) return;

  //   onIndexChange(i);

  //   Animated.spring(translateX, {
  //     toValue: -i * width,
  //     useNativeDriver: true,
  //   }).start();

  //   centerTab(i);
  // };


  const switchTab = (i: number) => {
  if (i < 0 || i >= routes.length) return;
  onIndexChange(i); // animation now reacts automatically
};
  const centerTab = (i: number) => {
    const tabCenterX = i * TAB_WIDTH + TAB_WIDTH / 2;
    const screenCenterX = width / 2;

    tabScrollRef.current?.scrollTo({
      x: Math.max(tabCenterX - screenCenterX, 0),
      animated: true,
    });
  };

  React.useEffect(() => {
  Animated.spring(translateX, {
    toValue: -index * width,
    useNativeDriver: true,
  }).start();

  centerTab(index);
}, [index]);

  return (
    <View style={{ flex: 1 }}>
      {/* TAB BAR */}
      <View style={{ maxHeight: 70 }}>
        <ScrollView
          ref={tabScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {routes.map((r, i) => {
            const isActive = i === index;
            return (
              <TouchableOpacity
                key={r.key}
                style={[styles.tab, { width: TAB_WIDTH }]}
                onPress={() => switchTab(i)}
              >
                <Text
                  style={[styles.tabText, isActive && styles.activeTabText]}
                >
                  {r.title}
                </Text>
                {isActive && <View style={styles.indicator} />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* CONTENT */}
      <Animated.View
        style={{
          flex: 1,
          // width: Dimensions.get('screen').width - 16,
          flexDirection: 'row',
          width: width * routes.length,
          transform: [{ translateX }],
        }}
      >
        {routes.map((r, i) => (
          <View key={r.key} style={{ width,paddingRight:scale(25) }}>
            {i === index ? renderScene(r.key) : null}
          </View>
        ))}
        {/* {routes.map(r => (
          <View key={r.key} style={{ width, flex: 1 }}>
            <View style={{ flex: 1 }}>{renderScene(r.key)}</View>
          </View>
        ))} */}
      </Animated.View>
    </View>
  );
};

// const styles = StyleSheet.create({
//   tabBar: {
//     flexDirection: 'row',
//     height: 50,
//     backgroundColor: '#fff',
//   },
//   tab: {
//     flex: 1,
//     height: 60,

//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   tabText: {
//     fontSize: 18,
//     color: '#444',
//     paddingBottom: 8,
//   },
//   activeTabText: {
//     color: '#FF7801',
//     fontWeight: '600',
//   },
//   indicator: {
//     height: 3,
//     backgroundColor: '#FF7801',
//     width: '100%',
//     marginTop: 4,
//   },
// });
const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#fff',
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 16,
    color: '#444',
    paddingBottom: 8,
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
