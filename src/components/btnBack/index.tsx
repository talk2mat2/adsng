import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { ScaledSheet, scale } from 'react-native-size-matters';

import { NavigationProp, ParamListBase } from '@react-navigation/native';
import { theme as themeColor } from '../../theme';
import AntDesign from 'react-native-vector-icons/Feather';
interface props {
  navigation: NavigationProp<ParamListBase>;
  backPress?: () => void;
}
const BtnBack: React.FC<props> = ({ navigation, backPress }) => {
  function onPress() {
    if (backPress) {
      backPress?.();
    } else {
      navigation?.goBack();
    }
  }
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.container}>
        <AntDesign name="arrow-left" color={themeColor.colors.dark} size={30} />
      </View>
    </TouchableOpacity>
  );
};
const styles = ScaledSheet.create({
  container: {
    height: 32,
    width: 32,
    borderRadius: 32,
    justifyContent: 'center',

    alignItems: 'center',
  },
  img: {
    height: 20,
  },
});

export default BtnBack;
