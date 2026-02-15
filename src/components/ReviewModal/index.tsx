import React, { useState } from 'react';
import { Dimensions, FlatList, Image, ScrollView, View } from 'react-native';

import { scale, ScaledSheet } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';

import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import CustomHeader from '../../components/customeHeader';
import { Chip, Text, TextInput, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Buttons from '../buttons';
import { Formik } from 'formik';
import { step1Schema } from '../../validations/signupSchema';
import Spinner from '../spinner';
import { useContactUsMutation } from '../../services';
import { showToast } from '../../helpers/toast';
import { useCurrentUser } from '../../hooks/useCurrentUser';

interface props {
  navigation: NavigationProp<ParamListBase>;
  goBack: () => void;
  isSuccess?: boolean;
  message?: string;
  subText?: string;
}

const ReviewModal: React.FC<props> = ({
  navigation,
  goBack,
  isSuccess = true,
  message = 'It only takes a couple of minutes to review your experience',
  subText = '',
}) => {
  const { data } = useCurrentUser();
  const theme = useTheme();
  const [contactUs] = useContactUsMutation();
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);
  const handleClose = () => {
    goBack?.();
  };

  const handleSubmit = async (payload: any) => {
    // Your submit logic here
    setLoading(true);
    const datas = new FormData();
    datas.append('email', data?.email);
    datas.append('message', payload?.description);
    datas.append('subject', 'Feedback');
    datas.append('name', data?.first_name);
    try {
      const response: { data: any } = await contactUs(datas);
      if (response?.data?.success) {
        showToast({
          message: response.data.message, // e.g., "Invalid login details"
          type: 'success',
        });
        goBack?.();
        // setTimeout(() => {
        //   navigation.dispatch(
        //     CommonActions.reset({
        //       index: 0,
        //       routes: [{ name: 'HomeNav' }], // replace with your home route
        //     }),
        //   );
        // }, 300);
      }
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
      goBack?.();
      showToast({
        message: 'Something went wrong  ', // e.g., "Invalid login details"
        type: 'danger',
      });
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
      <View style={[{ alignItems: 'center', width: '100%' }]}>
        <Text style={[styles.title]}>Let us know what you think</Text>
      </View>
      <View style={{ alignItems: 'center', width: '100%', marginBottom: 20 }}>
        <Text style={styles.text}>{message}</Text>
      </View>

      <View style={{ width: '100%' }}>
        {loading ? (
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
        ) : (
          <Formik
            initialValues={{
              //   email: '',
              //   name: '',
              //   phoneNumber: '',
              //   password: '',
              description: '',
            }}
            // initialValues={initialData}
            validationSchema={step1Schema}
            onSubmit={values => {
              console.log('Form Submitted:', values);
              handleSubmit(values);
              // handleDetail();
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
              <>
                <View>
                  <View style={{ marginTop: 3 }}>
                    <TextInput
                      label=""
                      outlineColor="#D0D5DD" // default border color
                      activeOutlineColor="#4A90E2" // when focused
                      value={values.description}
                      onChangeText={handleChange('description')}
                      onBlur={handleBlur('description')}
                      placeholder="Review"
                      mode="outlined"
                      multiline
                      numberOfLines={5}
                      style={styles.textarea}
                      maxLength={500}
                      error={touched.description && !!errors.description}
                    />
                    {touched.description && errors.description && (
                      <Text style={{ color: 'red' }}>{errors.description}</Text>
                    )}
                  </View>
                </View>

                <View style={{ marginTop: 12 }}>
                  <Text style={styles.label}>
                    This helps potential skilled workers to know more about what
                    they are to get done
                  </Text>
                </View>
                <View style={{}}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginTop: 20,
                    }}
                  >
                    <Buttons
                      type="outlined"
                      onPress={goBack}
                      title="Cancel"
                      buttonStyle={{ width: '35%' }}
                    />
                    <Buttons
                      onPress={handleSubmit}
                      title="Submit"
                      buttonStyle={{ width: '35%' }}
                    />
                  </View>
                </View>

                {/* <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginTop: 20,
                      marginBottom: 40,
                    }}
                  >
                    <View style={{ maxWidth: '30%' }}>
                      <Buttons
                        type="outlined"
                        onPress={handleBack}
                        title="Back"
                      />
                    </View>

                    <View style={{ maxWidth: '30%' }}>
                      <Buttons onPress={handleSubmit} title="Continue" />
                    </View>
                  </View> */}
              </>
            )}
          </Formik>
        )}
      </View>
      <View style={{ alignItems: 'center', width: '100%', marginTop: 'auto' }}>
        {/* <View style={{ alignItems: 'center', marginTop: 20 }}>
          <Buttons type="outlined" onPress={handleClose} title="Close" />
        </View> */}

        {subText && (
          <View style={{ alignItems: 'center', marginTop: 20 }}>
            <Buttons
              onPress={() => navigation?.navigate('Home')}
              title="Go to Home"
            />
          </View>
        )}
      </View>
    </View>
  );
};

const styles = ScaledSheet.create({
  container: {
    paddingHorizontal: 3,
    minHeight: 200,
    overflow: 'scroll',
    paddingTop: '4%',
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
  textarea: {
    minHeight: 40,
    textAlignVertical: 'top', // Android: make text start at top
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
    color: themeColor.colors.darkText,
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

  label: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
    fontWeight: '500',
  },
});

export default ReviewModal;
