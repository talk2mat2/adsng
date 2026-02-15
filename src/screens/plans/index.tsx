import React, { useState } from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/Feather';
import { scale, ScaledSheet } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';

import {
  Avatar,
  Divider,
  List,
  Text,
  TextInput,
  useTheme,
} from 'react-native-paper';
import ServiceItemCard from '../../components/serviceItemCard';
import { useAnimatedModal } from '../../hooks/useModals';
import CategoryDetail from '../../components/detailCategory';
import CustomHeader from '../../components/customeHeader';
import Buttons from '../../components/buttons';
import { useGetSubs, usePaystackIntent } from '../../services';
import Spinner from '../../components/spinner';
import { showToast } from '../../helpers/toast';
import { PaystackPaymentIntentResponse } from '../../interfaces/paystackResponse';
import PaystackPayment from '../../components/paystack';
import { useAlertModal } from '../../hooks/useAlertModals';
import { useQueryClient } from '@tanstack/react-query';

interface props {
  navigation: NavigationProp<ParamListBase>;
}

const Plans: React.FC<props> = ({ navigation }) => {
  const { openModal, closeModal, ModalWrapper } = useAlertModal();
  const { subs, isLoading } = useGetSubs();
  const queryClient = useQueryClient();
  const [openPay, setOpenPay] = useState<
    PaystackPaymentIntentResponse | undefined
  >(undefined);
  const theme = useTheme();
  const [getIntent] = usePaystackIntent();
  const handleDetail = () => {
    openModal();
  };
  const closeDetail = () => {
    closeModal();
  };
  console.log(subs, 'subs');
  const handleInitiatePay = async (id: any) => {
    const formData = new FormData();
    formData.append('quote_request_subscription_plan_id', id);
    formData.append('callbackUrl', 'https://www.connectnigeria.com');
    const response = await getIntent(formData);
    if (!response?.data?.success) {
      showToast({
        message: response?.data?.message || 'Failed to update',
        type: 'danger',
      });
      return;
    }
    // showToast({
    //   message: response.data.message || 'The request was successful',
    //   type: 'success',
    // });
    const res = response?.data as PaystackPaymentIntentResponse;
    openModal();
    setOpenPay(res);
  };
  return (
    <>
      <ModalWrapper>
        {/* <CategoryDetail navigation={navigation} goBack={closeDetail} /> */}
        <PaystackPayment
          onPaymentComplete={() => {
            closeModal();
            queryClient.invalidateQueries({ queryKey: ['sub-types'] });
            setTimeout(() => {
              navigation.navigate('HomeNav', {
                screen: 'Dashboard',
              });
            }, 500);
          }}
          authorizationUrl={openPay?.data?.authorization_url || ''}
        />
      </ModalWrapper>

      <View
        style={[styles.container, { backgroundColor: theme.colors.background }]}
      >
        <CustomHeader
          navigation={navigation}
          showIcon={true}
          showNav={true}
          title="Plans"
        />
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ paddingBottom: 10 }}
        >
          {subs?.map((item, index: number) => (
            <View key={index} style={{ marginBottom: 16 }}>
              <View
                style={{
                  height: 190,
                  borderWidth: 1,
                  borderRadius: 10,
                  borderColor: themeColor.colors.lightDarkGray,

                  marginTop: 3,
                  padding: 16,
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text style={styles.title}>{item.name}</Text>
                </View>
                <View style={{ marginTop: '3%' }}>
                  <Text>{item?.description}</Text>
                </View>
                <View style={{ marginTop: 'auto' }}>
                  <Text style={styles.title}>
                    {item?.number_of_quotes} quote
                  </Text>
                </View>
                <View style={{ width: '100%', marginTop: 'auto' }}>
                  <Buttons
                    type="outlined"
                    onPress={() => handleInitiatePay(item?.id)}
                    textStyle={{ color: theme?.colors.background }}
                    buttonStyle={{
                      backgroundColor:
                        item?.name === 'Standard Plan'
                          ? themeColor.colors.lightBlue
                          : item?.name === 'Pro Plan'
                          ? themeColor.colors.lightCyan
                          : themeColor.colors.lightPurple,
                      height: 55,
                    }}
                    title={`₦${item.price_in_ngn}`}
                  />
                </View>
              </View>
            </View>
          ))}
          {/* <View style={{ marginBottom: 16 }}>
            <View
              style={{
                height: 190,
                borderWidth: 1,
                borderRadius: 10,
                borderColor: themeColor.colors.lightDarkGray,
                elevation: 1,
                marginTop: 3,
                padding: 16,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
                <Text style={styles.title}>Basic Plano</Text>
              </View>
              <View style={{ marginTop: '3%' }}>
                <Text>Get up to 10 leads on the basic plan in 7 days</Text>
              </View>
              <View style={{ marginTop: 'auto' }}>
                <Text style={styles.title}>10 quote</Text>
              </View>
              <View style={{ width: '100%', marginTop: 'auto' }}>
                <Buttons
                  type="outlined"
                  // onPress={handleSubmit}
                  textStyle={{ color: theme?.colors.background }}
                  buttonStyle={{
                    backgroundColor: themeColor.colors.lightPurple,
                    height: 55,
                  }}
                  title="₦3,000.00"
                />
              </View>
            </View>
          </View>
          <View style={{ marginBottom: 16 }}>
            <View
              style={{
                height: 190,
                borderWidth: 1,
                borderRadius: 10,
                borderColor: themeColor.colors.lightDarkGray,
                elevation: 1,
                marginTop: 3,
                padding: 16,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
                <Text style={styles.title}>Basic Plano</Text>
              </View>
              <View style={{ marginTop: '3%' }}>
                <Text>Get up to 10 leads on the basic plan in 7 days</Text>
              </View>
              <View style={{ marginTop: 'auto' }}>
                <Text style={styles.title}>10 quote</Text>
              </View>
              <View style={{ width: '100%', marginTop: 'auto' }}>
                <Buttons
                  type="outlined"
                  // onPress={handleSubmit}
                  textStyle={{ color: theme?.colors.background }}
                  buttonStyle={{
                    backgroundColor: themeColor.colors.lightBlue,
                    height: 55,
                  }}
                  title="₦5,000.00"
                />
              </View>
            </View>
          </View>

          <View
            style={{
              height: 190,
              borderWidth: 1,
              borderRadius: 10,
              borderColor: themeColor.colors.lightDarkGray,
              elevation: 1,
              marginTop: 3,
              padding: 16,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}
            >
              <Text style={styles.title}>Basic Plano</Text>
            </View>
            <View style={{ marginTop: '3%' }}>
              <Text>Get up to 10 leads on the basic plan in 7 days</Text>
            </View>
            <View style={{ marginTop: 'auto' }}>
              <Text style={styles.title}>10 quote</Text>
            </View>
            <View style={{ width: '100%', marginTop: 'auto' }}>
              <Buttons
                type="outlined"
                // onPress={handleSubmit}
                textStyle={{ color: theme?.colors.background }}
                buttonStyle={{
                  backgroundColor: themeColor.colors.lightCyan,
                  height: 55,
                }}
                title="₦6,000.00"
              />
            </View>
          </View> */}
        </ScrollView>
      </View>
      {isLoading && (
        <View style={styles.spinnerOverlay}>
          <Spinner />
        </View>
      )}
    </>
  );
};

const styles = ScaledSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  textarea: {
    minHeight: 173, // ensure it looks like a textarea
    textAlignVertical: 'top', // Android: make text start at top
  },
  label: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
    fontWeight: '500',
  },
  item: {
    backgroundColor: '#f7f7f7',
    marginBottom: 10,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#bbb',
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
    fontSize: scale(13),
    fontWeight: '800',
    marginBottom: 8,
    color: themeColor.colors.darkText,
  },
  text: {
    fontSize: 18,
  },
  welcome: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '4%',
  },
  spinnerOverlay: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: '100%',
    zIndex: 99,
    height: '100%',
  },
});

export default Plans;
