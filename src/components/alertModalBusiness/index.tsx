import React from 'react';
import { Dimensions, FlatList, Image, ScrollView, View } from 'react-native';

import { scale, ScaledSheet } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';

import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import CustomHeader from '../../components/customeHeader';
import { Chip, Text, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Buttons from '../buttons';

interface props {
  navigation: NavigationProp<ParamListBase>;
  goBack: () => void;
  isSuccess?: boolean;
  message?: string;
  subText?: string;
}

const AlertModalBusiness: React.FC<props> = ({
  navigation,
  goBack,
  isSuccess = true,
  message = 'You’ve successfully updated your details',
  subText = '',
}) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const handleClose = () => {
    goBack?.();
  };
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
        },
      ]}
    >
      <View style={{ alignItems: 'center', width: '100%' }}>
        <Image
          source={
            isSuccess
              ? require('../../../assets/check2.png')
              : require('../../../assets/error.png')
          }
          style={{ width: 45, height: 45 }}
        />
      </View>
      <View style={{ alignItems: 'center', width: '100%', marginTop: '10%' }}>
        <Text
          style={[styles.title, { textAlign: 'center', fontSize: scale(19) }]}
        >
          Application Submitted!
        </Text>
      </View>
      <View style={{ alignItems: 'center', width: '100%', marginTop: '2%' }}>
        <Text style={[styles.title, { textAlign: 'center' }]}>{message}</Text>
      </View>
      <View style={{ alignItems: 'center', width: '100%', marginTop: '3%' }}>
        <Text style={styles.subText}>{subText}</Text>
      </View>
      {/* <View style={{ alignItems: 'center', width: '100%', marginTop: 'auto' }}>
        <View style={{ alignItems: 'center', marginTop: 20 }}>
          <Buttons type="outlined" onPress={handleClose} title="Close" />
        </View>

        {subText && (
          <View style={{ alignItems: 'center', marginTop: 20 }}>
            <Buttons
              onPress={() => navigation?.navigate('Home')}
              title="Go to Home"
            />
          </View>
        )}
      </View> */}
      {/* <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: scale(30),
          gap: 30,
          width: '100%',
        }}
      >
        <View style={{ flex: 1, maxWidth: scale(100), marginRight: 15 }}>
          <Buttons
            type="outlined"
            // onPress={() => handleBack()}
            title="Cancel"
          />
        </View>

        <View style={{ flex: 1 }}>
          <Buttons
            // disabled={loading || googleIsloading}
            // onPress={handleSubmit}
            title="Make Payment"
          />
        </View>
      </View> */}
      <View
        style={{
          flexDirection: 'row',
          marginTop: scale(30),
          width: '100%',
        }}
      >
        <View style={{ flex: 1, marginRight: 12 }}>
          <Buttons type="outlined" title="Cancel" />
        </View>

        <View style={{ flex: 1 }}>
          <Buttons title="Make Payment" />
        </View>
      </View>
    </View>
  );
};

const styles = ScaledSheet.create({
  container: {
    minHeight: 228,
    overflow: 'scroll',
    paddingTop: '10%',
  },
  img: {
    width: '100%',
    objectFit: 'cover',
  },

  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  chip: {
    margin: 4,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 16,
    elevation: 0,
  },
  wrapper: {
    alignItems: 'center',
    paddingBottom: 180,
  },
  spacingX: {
    height: '10@vs',
  },

  spacingTop: {
    height: '8@vs',
  },
  title: {
    fontSize: scale(14),
    fontWeight: '800',
    marginBottom: 8,
    color: '#000000',
  },
  text: {
    fontSize: scale(15),
    fontWeight: '400',
    textAlign: 'center',
  },
  subText: {
    fontSize: scale(15),
    fontWeight: '400',
    textAlign: 'center',
    color: '#667085',
  },
  textTags: {
    fontSize: scale(13),
    fontWeight: '400',
  },
  welcome: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '4%',
  },
});

export default AlertModalBusiness;
