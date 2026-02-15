import React from 'react';
import { Dimensions, FlatList, Image, ScrollView, View } from 'react-native';

import { scale, ScaledSheet } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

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
  handleSubmit?: () => void;
  isSuccess?: boolean;
  message?: string;
  subText?: string;
}

const IndemnityModal: React.FC<props> = ({
  navigation,
  goBack,
  isSuccess = true,
  message = 'You’ve successfully updated your details',
  subText = '',
  handleSubmit,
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
      <View
        style={{ alignItems: 'flex-start', width: '100%', marginTop: '1%' }}
      >
        <Text
          style={[styles.title, { textAlign: 'center', fontSize: scale(14) }]}
        >
          Become a Vendor on Connect Nigeria
        </Text>
        <Text style={[styles.text, { textAlign: 'left', fontSize: scale(13) }]}>
          By signing up as a vendor, you agree to:
        </Text>
      </View>

      <View
        style={{
          alignItems: 'flex-start',
          width: '100%',
          marginTop: '2%',
          flexDirection: 'row',
        }}
      >
        <Icon
          name="check"
          size={20}
          style={{ fontWeight: 'bold' }}
          color={themeColor.colors.primary}
        />
        <View  style={{ flex: 1,maxWidth:"90%"}}>
          <Text
            style={[
              styles.title,
              { textAlign: 'left', alignSelf: 'flex-start' },
            ]}
          >
            Enable Quote Requests
          </Text>
          <Text
            style={[styles.subText, { textAlign: 'left', fontSize: scale(13) }]}
          >
            Allow customers to request quotes for your products and services.
            This will help you connect with potential customers and grow your
            business.
          </Text>
        </View>
      </View>
      <View
        style={{
          alignItems: 'flex-start',
          width: '100%',
          marginTop: '2%',
          flexDirection: 'row',
        }}
      >
        <Icon
          name="check"
          size={20}
          style={{ fontWeight: 'bold' }}
          color={themeColor.colors.primary}
        />
     <View  style={{ flex: 1,maxWidth:"90%"}}>
          <Text
            style={[
              styles.title,
              { textAlign: 'left', alignSelf: 'flex-start' },
            ]}
          >
            Maintain Professional Standards
          </Text>
          <Text
            style={[styles.subText, { textAlign: 'left', fontSize: scale(13) }]}
          >
            Keep your business information accurate and up-to-date. Respond to
            customer inquiries in a timely manner.
          </Text>
        </View>
      </View>
      <View
        style={{
          alignItems: 'flex-start',
          width: '100%',
          marginTop: '2%',
          flexDirection: 'row',
        }}
      >
        <Icon
          name="check"
          size={20}
          style={{ fontWeight: 'bold' }}
          color={themeColor.colors.primary}
        />
        <View  style={{ flex: 1,maxWidth:"90%"}}>
          <Text
            style={[
              styles.title,
              { textAlign: 'left', alignSelf: 'flex-start' },
            ]}
          >
            Admin Approval
          </Text>
          <Text
            style={[styles.subText, { textAlign: 'left', fontSize: scale(13) }]}
          >
            Your quote request feature will be submitted to our admin team for
            review and approval.
          </Text>
        </View>
      </View>
      <View
        style={{
          alignItems: 'center',
          width: '100%',
          marginVertical: '5%',
               backgroundColor: '#F0F6FE',
          borderColor: '#AEBDE6',
          borderWidth: 1,
        }}
      >
        <Text
          style={[
            styles.subText,
            {
              textAlign: 'left',
              fontSize: scale(13),
              color: '#000000',
              borderRadius: 3,
              padding: 4,
              paddingHorizontal: 20,
            },
          ]}
        >
          💡 Note: After you complete your business information, we'll
          automatically submit a request to enable quote requests. The admin
          team will review and approve your request shortly.
        </Text>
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
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: scale(30),

          width: '100%',
        }}
      >
        <View style={{ flex: 1, maxWidth: scale(100), marginRight: 15 }}>
          <Buttons
            type="outlined"
            onPress={() => navigation?.goBack()}
            title="Cancel"
          />
        </View>

        <View style={{ flex: 1, maxWidth: '42%' }}>
          <Buttons
            // disabled={loading || googleIsloading}
            onPress={handleSubmit}
            title="Proceed"
          />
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

export default IndemnityModal;
