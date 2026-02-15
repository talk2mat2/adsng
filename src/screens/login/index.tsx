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
  useRoute,
} from '@react-navigation/native';
import { Text, useTheme } from 'react-native-paper';
import FormInput from '../../components/input';
import { LoginSchema, signupSchema } from '../../validations/signupSchema';
import Buttons from '../../components/buttons';
import Layouts from '../../components/layout';
import { scale, verticalScale } from 'react-native-size-matters';
import { useLoginMutation, useLoginMutationGoogle } from '../../services';
import { useEffect, useState } from 'react';
import { showToast } from '../../helpers/toast';
import { LoginResponse, mockToken, mockUsers } from '../../interfaces/IUser';
import { useDispatch } from 'react-redux';
import { logIn, onboareded } from '../../redux/reducers/usersSlice';
import { storeToken } from '../../helpers';
import Spinner from '../../components/spinner';
import { useGoogleSignIn } from '../../hooks/useGoogleSign';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { env } from '../../env';

const Login = () => {
  const [logInUser] = useLoginMutation();
  const [logInUserGoogle] = useLoginMutationGoogle();
  const dispatch = useDispatch();
  const route = useRoute();
  const { isLoggedIn } = useCurrentUser();
  const [loading, setLoading] = useState(false);
  const {
    user,
    loading: googleIsloading,
    error,
    signIn,
    signOut,
  } = useGoogleSignIn();

  const login = async (payload: any) => {
    dispatch(logIn(mockUsers));
    storeToken(mockToken);
    setTimeout(() => {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'HomeNav' }], 
        }),
      );
    }, 300);
    return;
    setLoading(true);

    const datas = new FormData();
    datas.append('email', payload?.email);
    datas.append('password', payload?.password);

    try {
      const response: { data: LoginResponse } = await logInUser(datas);
      if (response?.data?.success) {
        // dispatch(logIn(response.data.data?.user));
        // dispatch(onboareded());
        // storeToken(response.data.data.token);
        dispatch(logIn(mockUsers));
        storeToken(mockToken);
        showToast({
          message: response.data.message, // e.g., "Invalid login details"
          type: 'success',
        });
        setTimeout(() => {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: 'HomeNav' }], // replace with your home route
            }),
          );
        }, 300);
      }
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
    if (isLoggedIn) {
      dispatch(onboareded());
      navigation?.navigate('HomeNav');
    }
  }, [route]);
  const loginGoogle = async (payload: any) => {
    setLoading(true);
    const datas = new FormData();
    datas.append('code', payload?.serverAuthCode);
    datas.append('callbackUrl', 'https://hllo.com');

    try {
      const response: { data: LoginResponse } = await logInUserGoogle(datas);
      if (response?.data?.success) {
        dispatch(logIn(response.data.data?.user));
        storeToken(response.data.data.token);
        showToast({
          message: response.data.message, // e.g., "Invalid login details"
          type: 'success',
        });
        setTimeout(() => {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: 'HomeNav' }], // replace with your home route
            }),
          );
        }, 300);
      }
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

  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const theme = useTheme();

  const handleLogin = (values: any) => {
    login(values);
  };

  useEffect(() => {
    if (user?.type === 'success' && user?.data) {
      const userData = user.data;
      loginGoogle({ serverAuthCode: userData.serverAuthCode });
    }
  }, [user, googleIsloading]);

  return (
    <Layouts>
      <View style={styles.continue}>
        <Text
          style={[
            styles.text,
            {
              color: '#027AFF',
              fontSize: scale(25),
              fontWeight: 'bold',
              marginBottom: 10,
            },
          ]}
        >
          Log in to Ads.Ng
        </Text>
        <Text style={styles.text}>
          By continuing, you agree to our Terms of Service and acknowledge
          our Privacy Policy.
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
        <View style={{ alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
          >
            <Text style={[styles.footerLink, { color: '#64748B' }]}>OR</Text>
          </TouchableOpacity>
        </View>
        <View style={{ marginTop: '10%' }}>
          <Formik
            initialValues={{
              email: '',
              password: '',
            }}
            validationSchema={LoginSchema}
            onSubmit={values => {
              handleLogin(values);
              console.log(values);
            }}
          >
            {({ handleChange, handleBlur, handleSubmit, values }) => (
              <View>
                <View>
                  <FormInput
                    name="email"
                    label="Email"
                    placeholder="Enter your email address"
                  />
                </View>
                {/* spinner */}
                <View>
                  <FormInput
                    name="password"
                    label="Password"
                    placeholder="Password"
                    isPassword
                  />
                </View>
                {loading && (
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

                <View style={{ marginTop: 28, width: '100%' }}>
                  <Buttons
                    onPress={handleSubmit}
                    title="Login"
                    buttonStyle={{
                      paddingVertical: verticalScale(8),
                      height: verticalScale(40),
                      borderRadius: 24,
                    }}
                    disabled={loading || googleIsloading}
                  />
                </View>

                <View style={{ alignItems: 'center' }}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('ForgotPassword')}
                  >
                    <Text
                      style={[
                        styles.footerLink,
                        {
                          color: theme.colors.primary,
                          marginLeft: 3,
                          marginTop: 14,
                        },
                      ]}
                    >
                      Forgot Password?
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.footerContainer}>
                  <Text style={styles.footerLabel}>New User? </Text>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Signup')}
                  >
                    <Text
                      style={[
                        styles.footerLink,
                        { color: theme.colors.primary, marginLeft: 3 },
                      ]}
                    >
                      Sign Up
                    </Text>
                  </TouchableOpacity>
                </View>
                {/* <View style={styles.footerContainer}>
                  <Text style={[styles.footerLabel, { marginTop: 8 }]}>
                    Version {env.APP_VERSION}
                  </Text>
                </View> */}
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
    flex: 1,
    paddingTop: '15%',
    paddingHorizontal: 20,
    marginBottom: '30%',
  },
  title: {
    fontSize: scale(25),
    fontWeight: 'bold',
    marginBottom: 8,
  },
  text: {
    fontSize: scale(14),
    textAlign: 'center',
  },
  footerContainer: {
    marginTop: 12,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerLabel: {
    textAlign: 'right',
    fontSize: scale(13),
  },
  footerLink: {
    fontWeight: 'bold',
    fontSize: scale(13),
  },
});
export default Login;
