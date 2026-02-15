import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { scale, ScaledSheet } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';
import * as Yup from 'yup';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import CustomHeader from '../../components/customeHeader';
import { Button, Chip, Text, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Buttons from '../buttons';
import FormInput from '../input';
import { Formik } from 'formik';
import Spinner from '../spinner';
import { showToast } from '../../helpers/toast';
import { useTransferMutation } from '../../services';

export const Schema = Yup.object().shape({
  amount: Yup.number()
    .typeError('Enter a valid amount')
    .required('Amount is required')
    .test(
      'max-balance',
      'Withdrawal amount cannot exceed available balance',
      function (value) {
        const { balance } = this.parent;
        return Number(value) <= Number(balance);
      },
    ),
});

interface props {
  navigation: NavigationProp<ParamListBase>;
  goBack: () => void;
  isSuccess?: boolean;
  message?: string;
  subText?: string;
}

const AlertModalWithDraw: React.FC<props> = ({
  navigation,
  goBack,
  isSuccess = true,
  message = 'You’ve successfully updated your details',
  subText = '',
}) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [uploading, setUploading] = useState(false);
  const [initiateTransfer] = useTransferMutation();

  const handleClose = () => {
    goBack?.();
  };

  const handleSubmit = async (values: any) => {
    setUploading(true);

    const formData = new FormData();
    formData.append('amount', Number(values?.amount));
    formData.append('reason', ' Request withdrawal of earned commissions');

    try {
      const response = await initiateTransfer(formData);
      if (!response?.data?.success) {
        goBack();
        showToast({
          message: response?.data?.message || 'Request Failed',
          type: 'danger',
        });
        return;
      }

      showToast({
        message: 'Withdrawal Request Sent Successfully',
        type: 'success',
      });

      setTimeout(() => {
        goBack();
      }, 2000);
    } catch (error: any) {
      goBack();
      if (error.response?.data?.message) {
        showToast({
          message: error.response.data.message,
          type: 'danger',
        });
      } else {
        showToast({
          message: 'Something went wrong. Please try again.',
          type: 'danger',
        });
      }
    } finally {
      setUploading(false);
    }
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
      <View style={{ alignItems: 'flex-start', width: '100%' }}>
        <Text style={[styles.title]}>Withdraw Your Earnings</Text>
      </View>
      <View style={{ alignItems: 'flex-start', width: '100%' }}>
        <Text style={[styles.text]}>
          Enter the amount you wish to withdraw from your unpaid earnings.
        </Text>
      </View>

      <Formik
        initialValues={{
          amount: '',
          balance: 10000,
        }}
        validationSchema={Schema}
        onSubmit={values => {
          handleSubmit(values);
          console.log(values);
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values }) => (
          <>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                backgroundColor: '#E1E7F080',
                alignItems: 'center',
                paddingHorizontal: 10,
                height: scale(55),
                marginVertical: 20,
              }}
            >
              <Text style={[styles.text]}>Available Balance</Text>
              <Text style={[styles.title]}>
                ₦{values.balance.toLocaleString()}
              </Text>
            </View>
            <View>
              <FormInput
                name="amount"
                label="Withdrawal Amount (NGN)"
                placeholder="0.00"
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                // backgroundColor: '#E1E7F080',
                alignItems: 'center',
                paddingHorizontal: 10,
                height: scale(55),
                borderWidth: 1,
                borderColor: '#E5E7EB',
              }}
            >
              <Text>
                Funds will be transferred to your registered bank account within
                24 hours.
              </Text>
            </View>
            {uploading && (
              <View style={styles.spinnerOverlay}>
                <Spinner />
              </View>
            )}
            <View
              style={{ alignItems: 'center', width: '100%', marginTop: 10 }}
            >
              <View
                style={{
                  marginTop: 20,
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                  gap: 20,
                }}
              >
                <Button
                  mode="outlined"
                  onPress={goBack}
                  style={[styles.button]}
                  labelStyle={[
                    {
                      fontSize: scale(15),
                      fontWeight: '800',
                      color: '#000000',
                    },
                  ]}
                  contentStyle={{ paddingVertical: 4, paddingHorizontal: 0 }}
                >
                  Close
                </Button>
                <Button
                  mode="contained"
                  onPress={handleSubmit}
                  style={[styles.button, { backgroundColor: '#FF7801' }]}
                  labelStyle={[{ fontSize: scale(15), fontWeight: '800' }]}
                  contentStyle={{ paddingVertical: 4, paddingHorizontal: 0 }}
                >
                  WithDraw
                </Button>
              </View>
            </View>
          </>
        )}
      </Formik>
    </View>
  );
};

const styles = ScaledSheet.create({
  container: {
    paddingHorizontal: 6,
    minHeight: 228,
    overflow: 'scroll',
    paddingTop: '10%',
  },
  spinnerOverlay: {
    ...StyleSheet.absoluteFillObject,
    // backgroundColor: 'rgba(255,255,255,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99,
  },
  button: {
    maxWidth: 220,
    paddingHorizontal: 0,

    borderRadius: 100,
    minHeight: 34,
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
    fontSize: scale(18),
    fontWeight: '800',
    marginBottom: 8,
    color: themeColor.colors.darkText,
  },
  text: {
    fontSize: scale(14),
    fontWeight: '400',
    color: '#667085',
  },
  subText: {
    fontSize: scale(15),
    fontWeight: '400',
    textAlign: 'center',
    color: themeColor?.colors.darkBlue1,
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

export default AlertModalWithDraw;
