import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { theme as themeColor } from '../../theme';
import { scale } from 'react-native-size-matters';
import { Text } from 'react-native-paper';
import { CategoryNameType } from '../../interfaces/categoryType';

export const CategoryCard = ({ name, icon }: { name: string; icon: any }) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.icon}>
        <Image
          style={{ height: scale(33), width: scale(33) }}
          source={icon ? { uri: icon } : require('../../../assets/no.jpg')}
        />
      </View>
      <Text numberOfLines={1} ellipsizeMode='tail' style={styles.text}>{name}</Text>
    </View>
  );
};
export const Agric = () => {
  return (
    <TouchableOpacity style={styles.wrapper}>
      <View style={styles.icon}>
        <Image
          style={styles.logo}
          source={require('../../../assets/icon1.png')}
        />
      </View>
      <Text style={styles.text}>Agric</Text>
    </TouchableOpacity>
  );
};
export const Art = () => {
  return (
    <TouchableOpacity style={styles.wrapper}>
      <View style={styles.icon}>
        <Image
          style={styles.logo}
          source={require('../../../assets/icon2.png')}
        />
      </View>
      <Text style={styles.text}>Art</Text>
    </TouchableOpacity>
  );
};
export const Elect = () => {
  return (
    <TouchableOpacity style={[styles.wrapper]}>
      <View style={styles.icon}>
        <Image
          style={styles.logo}
          source={require('../../../assets/icon5.png')}
        />
      </View>
      <Text style={styles.text}>Electronics</Text>
    </TouchableOpacity>
  );
};
export const CUSNSTRUVT = () => {
  return (
    <TouchableOpacity style={[styles.wrapper]}>
      <View style={styles.icon}>
        <Image
          style={styles.logo}
          source={require('../../../assets/icon4.png')}
        />
      </View>
      <Text style={styles.text}>Construction</Text>
    </TouchableOpacity>
  );
};
export const Educatre = () => {
  return (
    <TouchableOpacity style={styles.wrapper}>
      <View style={styles.icon}>
        <Image
          style={styles.logo}
          source={require('../../../assets/icon3.png')}
        />
      </View>
      <Text style={styles.text}>Education & Vocat.</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  icon: {
    height: scale(53),
    width: scale(53),
    borderColor: themeColor.colors.lightGray3,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 53,
    // marginHorizontal: 6,
  },
  logo: { marginBottom: 10 },
  text: {
    fontSize: scale(11),
    textAlign: 'center',
    fontWeight: '500',
    color: themeColor.colors.dark,
  },
  wrapper: {
    alignItems: 'center',
    marginHorizontal: scale(2),
    maxWidth: scale(60),
    minWidth: scale(60),  
    // width: scale(70),
    flexDirection: 'column', // stack vertically (icon on top, text below)
  },
});
