import { Formik } from 'formik';
import {
  Button,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  useNavigation,
  NavigationProp,
  ParamListBase,
  CommonActions,
} from '@react-navigation/native';
import { Text, useTheme } from 'react-native-paper';
import FormInput from '../../components/input';
import { signupSchema } from '../../validations/signupSchema';
import Buttons from '../../components/buttons';
import Layouts from '../../components/layout';
import { scale, verticalScale } from 'react-native-size-matters';
import { useEffect, useState } from 'react';
import Spinner from '../../components/spinner';
import { showToast } from '../../helpers/toast';
import { storeToken } from '../../helpers';
import { logIn, removeReferralCode } from '../../redux/reducers/usersSlice';
import { useDispatch } from 'react-redux';
// import { useLoginMutationGoogle, useSignupMutation } from '../../services';
import { LoginResponse } from '../../interfaces/IUser';
import { useGoogleSignIn } from '../../hooks/useGoogleSign';
import { useCurrentUser } from '../../hooks/useCurrentUser';

const SignUp = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  // const [logInUserGoogle] = useLoginMutationGoogle();
  const [loading, setLoading] = useState(false);
  const {
    user,
    loading: googleIsloading,
    error,
    signIn,
    signOut,
  } = useGoogleSignIn();
  const { referral_code } = useCurrentUser();

  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const signup = {};
    const formData = new FormData();
    formData.append('first_name', values.first_name);
    formData.append('last_name', values.last_name);
    formData.append('email', values.email);
    formData.append('password', values.password);
    formData.append('password_confirmation', values.password_confirmation);
    formData.append('phone', values.phone);
    formData.append('callbackUrl', values.callbackUrl);
    if (referral_code) {
      formData.append('referee_code', referral_code?.toString());
    }

    try {
      // const response: { data: any } = await signup(formData);
      // // Simulate API call or navigation
      // console.log(response);
      // if (response?.data?.success) {
      //   dispatch(logIn(response.data.data?.user));
      //   dispatch(removeReferralCode());
      //   storeToken(response.data.data.token);
      //   showToast({
      //     message: response.data.message, // e.g., "Invalid login details"
      //     type: 'success',
      //   });
      //   setTimeout(() => {
      //     navigation.dispatch(
      //       CommonActions.reset({
      //         index: 0,
      //         routes: [{ name: 'HomeNav' }],
      //       }),
      //     );
      //   }, 3000);
      // }
    } catch (error: any) {
      console.log(error?.response);
      if (error.response?.data?.message) {
        console.log('Error Message:', error.response.data.message);
        showToast({
          message: error.response.data.message,
          type: 'danger',
        });
      } else {
        console.log('Unexpected error:', error);
        showToast({
          message: 'Something went wrong. Please try again.',
          type: 'danger',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const loginGoogle = async (payload: any) => {
    setLoading(true);
    const datas = new FormData();
    datas.append('code', payload?.serverAuthCode);
    datas.append('callbackUrl', 'https://hllo.com');

    try {
      // const response: { data: LoginResponse } = await logInUserGoogle(datas);
      // if (response?.data?.success) {
      //   dispatch(logIn(response.data.data?.user));
      //   storeToken(response.data.data.token);
      //   showToast({
      //     message: 'Successful', // e.g., "Invalid login details"
      //     type: 'success',
      //   });
      //   setTimeout(() => {
      //     navigation.dispatch(
      //       CommonActions.reset({
      //         index: 0,
      //         routes: [{ name: 'HomeNav' }],
      //       }),
      //     );
      //   }, 3000);
      // }
      // console.log(response?.data);
    } catch (error: any) {
      console.log(error?.response);
      if (error.response?.data?.message) {
        console.log('Error Message:', error.response.data.message);

        // Example: show it in a toast
        showToast({
          message: error.response.data.message, // e.g., "Invalid login details"
          type: 'danger',
        });
      } else {
        console.log('Unexpected error:', error);
        showToast({
          message: 'Something went wrong. Please try again.',
          type: 'danger',
        });
      }
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (user?.type === 'success' && user?.data) {
      const userData = user.data;
      loginGoogle({ serverAuthCode: userData.serverAuthCode });
    }
  }, [user, googleIsloading]);

  return (
    <Layouts>
      <View style={{ flex: 1, ...styles.continue }}>
        <Text
          style={[
            styles.text,
            { color: '#027AFF', fontSize: scale(25), fontWeight: 'bold' },
          ]}
        >
          Sign Up to Ads.Ng
        </Text>
        <Text style={styles.text}>Advertising Made Easy</Text>
        <View style={{ marginVertical: '2%' }}>
          <Text style={styles.text}>
            By continuing, you agree to our{' '}
            <Text
              style={[styles.footerLink, { color: theme.colors.primary }]}
              onPress={() => navigation.navigate('Terms')}
            >
              Terms of Service
            </Text>
            and{' '}
            <Text
              style={[styles.footerLink, { color: theme.colors.primary }]}
              onPress={() => navigation.navigate('Privacy')}
            >
              Privacy Policy
            </Text>
            .
          </Text>
        </View>

        <Text style={styles.text}>
          Don't worry, we never post without your permission.
        </Text>
        <View style={{ marginTop: 12, width: '100%' }}>
          <Buttons
            type="outlined"
            buttonStyle={{
              backgroundColor: '#F6F7F9',
              borderWidth: 0,
              paddingVertical: verticalScale(8),
              height: verticalScale(39),
            }}
            onPress={() => {
              signIn();
            }}
            disabled={loading || googleIsloading}
            title="Sign in with Google"
          >
            <Image
              source={require('../../../assets/google.png')}
              style={{ width: 20, height: 20, marginRight: 10 }}
            />
          </Buttons>
        </View>
        <View style={{ marginTop: 20 }}>
          <Formik
            initialValues={{
              first_name: '',
              last_name: '',
              email: '',
              password: '',
              password_confirmation: '',
              referral_code: referral_code || '',
              phone: '',
              callbackUrl: 'https://google.com',
            }}
            validationSchema={signupSchema}
            onSubmit={values => handleSubmit(values)}
          >
            {({ handleSubmit }) => (
              <View>
                {/* Spinner overlay */}
                {loading && (
                  <View style={styles.spinnerOverlay}>
                    <Spinner />
                  </View>
                )}

                <View>
                  <FormInput
                    name="first_name"
                    label="First Name"
                    placeholder="Enter your first name"
                  />
                </View>

                <View>
                  <FormInput
                    name="last_name"
                    label="Last Name"
                    placeholder="Enter your last name"
                  />
                </View>
                <View>
                  <View>
                    <FormInput
                      name="phone"
                      label="Phone Number"
                      placeholder="Enter your phone number"
                      keyboardType="phone-pad"
                    />
                  </View>
                </View>
                <View>
                  <FormInput
                    name="email"
                    label="Email"
                    placeholder="Enter your email address"
                  />
                </View>

                <View>
                  <FormInput
                    name="password"
                    isPassword
                    label="Password"
                    placeholder="Create a password"
                  />
                </View>

                <View>
                  <FormInput
                    name="password_confirmation"
                    isPassword
                    label="Confirm Password"
                    placeholder="Confirm your password"
                  />
                </View>

                {/* <View>
                  <FormInput
                    name="callbackUrl"
                    label="Callback URL"
                    placeholder="Enter callback URL"
                  />
                </View> */}

                <View style={{ marginTop: 28, width: '100%' }}>
                  <Buttons
                    buttonStyle={{ height: verticalScale(35) }}
                    onPress={handleSubmit}
                    title="Get Started"
                  />
                </View>
                <View style={styles.footerContainer}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Login')}
                  >
                    <Text
                      style={[
                        styles.footerLink,
                        { color: theme.colors.primary },
                      ]}
                    >
                      {' '}
                      Log In instead
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </Formik>
        </View>
      </View>
    </Layouts>
  );
};

const styles = StyleSheet.create({
  continue: {
    paddingHorizontal: 20,
    marginBottom: '20%',
  },
  title: {
    fontSize: scale(15),
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  spinnerOverlay: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: '100%',
    zIndex: 99,
    height: '100%',
  },
  text: {
    fontSize: scale(13),
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  footerText: {
    marginTop: 12,
    textAlign: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerContainer: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerLabel: {
    textAlign: 'center',
    fontSize: scale(13),
  },
  footerLink: {
    fontWeight: 'bold',
    fontSize: scale(13),
  },
});
export default SignUp;
