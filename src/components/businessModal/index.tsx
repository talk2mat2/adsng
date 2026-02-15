import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { scale, ScaledSheet, verticalScale } from 'react-native-size-matters';
import { useTheme, Text, Button, Chip } from 'react-native-paper';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import { useBusinessModify, useGetUserBusiness } from '../../services';
import { showToast } from '../../helpers/toast';
import Buttons from '../buttons';
import Dropdown2 from '../dropdown/dropDown2';
import Spinner from '../spinner';
import { theme as themeColor } from '../../theme';

interface Props {
  navigation: NavigationProp<ParamListBase>;
  goBack: () => void;
  isSuccess?: boolean;
  message?: string;
  subText?: string;
}

const BusinessModal: React.FC<Props> = ({
  goBack,
  isSuccess = true,
  message = 'You’ve successfully updated your details',
  subText = '',
}) => {
  const { data: ownerBusiness, isLoading } = useGetUserBusiness();
  const [selectedBusiness, setSelectedBusiness] = useState<string | number>('');
  const [loading, setLoading] = useState(false);
  const [updateBusiness] = useBusinessModify();
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const handleSubmitEnable = async (value: string | number, action = '') => {
    setLoading(true);
    const formData = new FormData();
    formData.append('business_id', value);
    formData.append('action', action);

    try {
      const response = await updateBusiness(formData);
      if (!response?.data?.success) {
        showToast({
          message: response?.data?.message || 'Failed to update',
          type: 'danger',
        });
        return;
      }
      showToast({
        message: response.data.message || 'The request was successful',
        type: 'success',
      });
    } catch (error: any) {
      const msg =
        error.response?.data?.message ||
        'Something went wrong. Please try again.';
      console.log('Error:', msg);
      showToast({ message: msg, type: 'danger' });
    } finally {
      setLoading(false);
      goBack();
    }
  };

  const businesses = ownerBusiness?.data?.businesses?.data || [];
  const hasBusinesses = businesses.length > 0;
  // console.log({ businesses });
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background, paddingVertical: 20 },
      ]}
    >
      {/* 1️⃣ Show Spinner while fetching user businesses */}
      {isLoading ? (
        <View style={styles.spinnerWrapper}>
          <Spinner />
        </View>
      ) : hasBusinesses ? (
        <>
          {/* 2️⃣ Show dropdown and buttons if businesses exist */}
          <View style={{ width: '100%' }}>
            <View style={{ maxWidth: '80%',alignSelf:"center" }}>
              <Chip
                icon={() => (
                  <View
                    style={{
                      width: 8,

                      height: 8,
                      borderRadius: 4,
                      backgroundColor:
                        businesses?.find(item => item?.id == selectedBusiness)
                          ?.qr_enable_request_status == 'pending'
                          ? '#FC8102'
                          : 'white',
                      alignSelf: 'center', // vertically centers the icon within Chip
                      marginTop: 1, // fine-tune alignment
                    }}
                  />
                )}
                compact
                style={{
                  marginBottom: scale(10),
                  backgroundColor:
                    businesses?.find(item => item?.id == selectedBusiness)
                      ?.qr_enable_request_status == 'pending'
                      ? '#FFF5E1'
                      // : '#E6F9EC',
                      : '#ffffff',
                  height: 28,
                  alignItems: 'center', // ensures vertical centering of content
                }}
                textStyle={{
                  color:
                    businesses?.find(item => item?.id == selectedBusiness)
                      ?.qr_enable_request_status == 'pending'
                      ? '#F28C28'
                      : 'green',
                  fontSize: 12,
                  marginTop: 1, // helps balance text vertically with icon
                }}
              >
                {businesses?.find(item => item?.id == selectedBusiness)
                  ?.qr_enable_request_status == 'pending'
                  ? 'Pending Activation'
                  : ''}
              </Chip>
            </View>

            {/* <Text>
              {`${
                businesses?.find(item => item?.id == selectedBusiness)
                  ?.qr_enable_request_status == 'pending'
                  ? 'Pending Activation'
                  : ''
              }`}
            </Text> */}
            <Dropdown2
              label="Business"
              placeholder="Select Business"
              value={selectedBusiness}
              options={businesses.map((item: any) => ({
                label: item.name || 'Unnamed Business',
                value: item.id,
              }))}
              onSelect={(val: string | number, item: any) => {
                setSelectedBusiness(val);
              }}
            />
          </View>

          <View style={{ width: '100%', marginTop: 'auto' }}>
            <View style={{ alignItems: 'center', marginTop: 20 }}>
              <Buttons
                disabled={
                  !selectedBusiness ||
                  businesses?.find(item => item?.id == selectedBusiness)
                    ?.qr_enable_request_status == 'pending'
                }
                buttonStyle={{ width: '100%' }}
                onPress={() => handleSubmitEnable(selectedBusiness, 'enable')}
                title="Enable Business"
              />
            </View>
            <View style={{ alignItems: 'center', marginTop: 20 }}>
              <Buttons
                disabled={
                  !selectedBusiness ||
                  businesses?.find(item => item?.id == selectedBusiness)
                    ?.qr_enable_request_status == 'pending'
                }
                buttonStyle={{ width: '100%' }}
                type="outlined"
                onPress={() => handleSubmitEnable(selectedBusiness, 'disable')}
                title="Disable Business"
              />
            </View>
          </View>
        </>
      ) : (
        // 3️⃣ Show empty state if no businesses
        <View style={styles.emptyWrapper}>
          <Text>No business found</Text>
          <View style={{ marginTop: 40, width: '100%', alignItems: 'center' }}>
            <Button
              mode="contained"
              style={styles.nextButton}
              labelStyle={{ color: '#fff', fontWeight: 'bold' }}
              onPress={() => {
                goBack();
                navigation.navigate('Join');
              }}
            >
              Add Business
            </Button>
          </View>
        </View>
      )}

      {/* 4️⃣ Overlay Spinner for action loading */}
      {loading && (
        <View style={styles.spinnerOverlay}>
          <Spinner />
        </View>
      )}
    </View>
  );
};

const styles = ScaledSheet.create({
  container: {
    paddingHorizontal: 16,
    minHeight: scale(220),
  },
  nextButton: {
    paddingVertical: verticalScale(2),
    borderRadius: scale(5),
    marginBottom: verticalScale(10),
    maxWidth: scale(120),
  },
  spinnerWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    height: scale(180),
  },
  emptyWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    height: scale(180),
  },
  spinnerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99,
  },
});

export default BusinessModal;
