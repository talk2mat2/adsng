import React, { useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import { useTheme, Text } from 'react-native-paper';
import {
  useNavigation,
  NavigationProp,
  ParamListBase,
} from '@react-navigation/native';
import { theme as themeColor } from '../../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import Login from '../../screens/login';

const { height } = Dimensions.get('window');

const slides = [
  {
    key: '1',
    title: 'Choose a Package',
    text: 'Explore our wide range of customisable products tailored to your brand’s style and needs. Select what fits your vision and get ready to make a statement.',
    logo: require('../../../assets/girl4.png'),
  },
  {
    key: '2',
    title: 'Pay',
    text: 'Enjoy a smooth, secure payment with convenient options at your fingertips. Your order is just a few clicks away from coming to life.',
    logo: require('../../../assets/Group.png'),
  },
  {
    key: '3',
    title: 'Design & Deliver',
    text: 'Our skilled design team crafts every detail to make your branding stand out. Once complete, we ensure prompt, reliable delivery right to your doorstep.',
    logo: require('../../../assets/girl44.png'),
  },
];

const Intro: React.FC = () => {
  const sliderRef = useRef<AppIntroSlider>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const theme = useTheme();
  const { data, role, onboarded } = useCurrentUser();
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  const renderItem = ({ item }: { item: any }) => (
    <View style={[styles.slide, { backgroundColor: theme.colors.background }]}>
      <View style={styles.bgImage}>
        <Image style={styles.logo} source={item.logo} resizeMode="contain" />
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.text}>{item.text}</Text>
      {/* Add padding so content never collides with dots/buttons */}
      <View style={{ height: height * 0.12 }} />
    </View>
  );

  const handleNext = () => {
    if (sliderRef.current) {
      sliderRef.current.goToSlide(activeIndex + 1, true);
    }
  };

  const renderPagination = (index: number) => (
    <View style={styles.paginationContainer}>
      {slides.map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            {
              backgroundColor: i === index ? themeColor.colors.primary : '#ccc',
            },
          ]}
        />
      ))}
    </View>
  );

  if (onboarded && activeIndex < slides.length - 1) {
    return <Login />;
  }
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      edges={['top', 'bottom']}
    >
      <AppIntroSlider
        ref={sliderRef}
        renderItem={renderItem}
        data={slides}
        renderPagination={renderPagination}
        onSlideChange={setActiveIndex}
        showNextButton={false}
        showDoneButton={false}
      />

      <View style={styles.buttonContainer}>
        {activeIndex < slides.length - 1 ? (
          <TouchableOpacity style={styles.button} onPress={handleNext}>
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate('Signup')}
              // onPress={() => navigation.navigate('SignUpProvider')}
            >
              <Text style={styles.buttonText}>Get Started</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Intro;

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    paddingTop: '20%',
    alignItems: 'center',
  },
  logo: {
    width: 300,
    height: 300,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  bgImage: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  paginationContainer: {
    position: 'absolute',
    bottom: height * 0.16, // relative instead of hardcoded 200
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
  },
  button: {
    backgroundColor: themeColor.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    minWidth: '85%',
    height: 48,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
