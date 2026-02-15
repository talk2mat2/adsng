import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { scale, ScaledSheet, verticalScale } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import { Chip, Text, TextInput, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Buttons from '../buttons';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { QuoteRequest } from '../../interfaces/quoteResponse';
import moment from 'moment';
import { useGetUserBusiness, useRespondToQuotes } from '../../services';
import { showToast } from '../../helpers/toast';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import Spinner from '../spinner';

interface props {
  navigation: NavigationProp<ParamListBase>;
  goBack: () => void;
  handleSubmit?: () => void;
  isSuccess?: boolean;
  message?: string;
  item?: QuoteRequest;
}

const item = {
  id: '1',
  name: 'David Hiel',
  title: 'Clean Cutz',
  price: '₦20,000.00',
  date: '27/09/2025',
  postedAgo: '5 hours ago',
  avatar: 'https://i.pravatar.cc/150?img=1',
  status: 'Active',
  description:
    'I want a personal hairstylist that I can always access whenever I need a hair cut',
};

// ✅ Yup validation schema
const validationSchema = Yup.object().shape({
  message: Yup.string()
    .required('Message is required')
    .min(10, 'Message must be at least 10 characters'),
});

const ReplyModal: React.FC<props> = ({
  goBack,
  handleSubmit = () => {},
  item,
}) => {
  const theme = useTheme();
  const [submiteData] = useRespondToQuotes();
  const { data: ownerBusiness, isLoading } = useGetUserBusiness();
  const { data, role } = useCurrentUser();

  const [uploading, setUploading] = useState(false);
  const handleClose = () => {
    goBack?.();
  };

  const handleSubmitData = async (vakues: any) => {
    setUploading(true);

    const formData = new FormData();
    formData.append('response', vakues?.message);
    formData.append('sp_budget', vakues?.sp_budget);
    formData.append(
      'business_id',
      ownerBusiness?.data?.businesses?.data?.[0]?.id,
    );
    formData.append('quote_request_id', item?.id);
    try {
      const response = await submiteData(formData);
      if (!response?.data?.success) {
        showToast({
          message: response?.data?.message || 'Failed to update kyc',
          type: 'danger',
        });
        goBack();
        return;
      }
      console.log(response, 'reply');
      goBack();
      handleSubmit();
    } catch (error: any) {
      goBack();
      if (error.response?.data?.message) {
        showToast({
          message: error.response.data.message,
          type: 'default',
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

    //asum successsfull

    // assume error here
    // showToast({ message: 'An error occured, unable to process' });
  };

  // console.log(ownerBusiness, 'ownerBusiness');
  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={{ alignItems: 'center' }}>
        <Text style={{ marginTop: 12, fontSize: 18, fontWeight: 'bold' }}>
          {item?.expertise}
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 10,
          flexWrap: 'wrap',
        }}
      >
        {item?.budget ? (
          <Text
            style={{
              color: theme.colors.primary,
              fontWeight: 'bold',
              fontSize: scale(15),
            }}
          >
            ₦{Number(item?.budget).toLocaleString()}
          </Text>
        ) : (
          <Chip
            icon={() => (
              <View
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: 'orange',
                  alignSelf: 'center',
                  marginTop: 1,
                }}
              />
            )}
            compact
            style={{
              backgroundColor: '#FFF5E1',
              height: 28,
              alignItems: 'center', // ensures vertical centering of content
            }}
            textStyle={{
              color: '#F28C28',
              fontSize: 12,
              marginTop: 1, // helps balance text vertically with icon
            }}
          >
            Negotiable
          </Chip>
        )}
        <Chip
          compact
          icon="calendar"
          style={{ backgroundColor: '#f2f2f2' }}
          textStyle={{ fontSize: 12 }}
        >
          Posted {moment(item?.created_at || '').fromNow()}
        </Chip>
        {/* <Chip
          icon="circle"
          compact
          selectedColor="green"
          style={{ backgroundColor: '#E6F9EC', height: 28 }}
          textStyle={{ color: 'green', fontSize: 12 }}
        >
          {item?.status}
        </Chip> */}
        <Chip
          icon={() => (
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor:
                  item?.status === 'pending' ? '#FC8102' : 'green',
                alignSelf: 'center', // vertically centers the icon within Chip
                marginTop: 1, // fine-tune alignment
              }}
            />
          )}
          compact
          style={{
            marginBottom: scale(10),
            backgroundColor:
              item?.status?.toLowerCase() === 'pending' ? '#FFF5E1' : '#E6F9EC',
            height: 28,
            alignItems: 'center', // ensures vertical centering of content
          }}
          textStyle={{
            color:
              item?.status?.toLowerCase() === 'pending' ? '#F28C28' : 'green',
            fontSize: 12,
            marginTop: 1, // helps balance text vertically with icon
          }}
        >
          {item?.status}
        </Chip>
      </View>
      {/* Formik wrapper */}
      {/* spinner */}
      {(uploading || isLoading) && (
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            position: 'absolute',
            width: '100%',
          }}
        >
          <Spinner />
        </View>
      )}
      {/* spinner */}
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <Formik
          initialValues={{ message: '', sp_budget: '' }}
          validationSchema={validationSchema}
          onSubmit={values => {
            handleSubmitData(values);
          }}
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <View style={{ marginTop: 10 }}>
              <TextInput
                label="Message"
                value={values.message}
                onChangeText={handleChange('message')}
                onBlur={handleBlur('message')}
                placeholder="Tell us more about yourself"
                mode="outlined"
                multiline
                outlineColor="#D0D5DD" // default border color
                activeOutlineColor="#4A90E2" // when focused
                numberOfLines={5}
                style={styles.textarea}
                maxLength={500}
                error={!!(touched.message && errors.message)}
              />
              {touched.message && errors.message && (
                <Text style={{ color: 'red', marginTop: 4, fontSize: 12 }}>
                  {errors.message}
                </Text>
              )}
              <View style={{ marginTop: 20 }}>
                <Text style={styles.label}>
                  How much are you charging for this service ?
                </Text>
                <TextInput
                  style={{
                    height: scale(40),
                    borderColor: '#D0D5DD',
                    borderRadius: scale(10),
                  }}
                  outlineColor="#D0D5DD" // default border color
                  activeOutlineColor="#4A90E2" // when focused
                  label=""
                  value={values.sp_budget}
                  onChangeText={text => {
                    // Remove anything that’s not a digit
                    const numericValue = text.replace(/[^0-9]/g, '');
                    handleChange('sp_budget')(numericValue);
                  }}
                  onBlur={handleBlur('sp_budget')}
                  placeholder="₦100,000"
                  mode="outlined"
                  keyboardType="numeric"
                  error={touched.sp_budget && !!errors.sp_budget}
                />
                {touched.sp_budget && errors.sp_budget && (
                  <Text style={styles.errorText}>{errors.sp_budget}</Text>
                )}
              </View>
              <View
                style={{ alignItems: 'center', width: '100%', marginTop: 20 }}
              >
                <View style={{ width: '60%' }}>
                  <Buttons
                    disabled={uploading || isLoading}
                    onPress={handleSubmit as any}
                    title="Submit Response"
                  />
                </View>
              </View>

              <View
                style={{ alignItems: 'center', width: '100%', marginTop: 10 }}
              >
                <View style={{ width: '60%' }}>
                  <Buttons
                    type="outlined"
                    onPress={handleClose}
                    title="Close"
                  />
                </View>
              </View>
            </View>
          )}
        </Formik>
      </ScrollView>
    </View>
  );
};

const styles = ScaledSheet.create({
  container: {
    height: verticalScale(400),
    overflow: 'scroll',
  },
  textarea: {
    minHeight: verticalScale(110),
    textAlignVertical: 'top',
    borderRadius: scale(10),
  },
  label: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
    fontWeight: '500',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
});

export default ReplyModal;
