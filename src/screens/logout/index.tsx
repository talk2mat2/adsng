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
import { scale } from 'react-native-size-matters';

import { useEffect, useState } from 'react';
import { showToast } from '../../helpers/toast';
import { LoginResponse } from '../../interfaces/IUser';
import { useDispatch } from 'react-redux';
import { logIn } from '../../redux/reducers/usersSlice';
import { storeToken } from '../../helpers';
import Spinner from '../../components/spinner';
import { useGoogleSignIn } from '../../hooks/useGoogleSign';
import { useCurrentUser } from '../../hooks/useCurrentUser';

const Logout = () => {
  const route = useRoute();

  const {
    user,
    loading: googleIsloading,
    error,
    signIn,
    signOut,
  } = useGoogleSignIn();
  const { data, role, handleLogout } = useCurrentUser();

  useEffect(() => {
    handleLogout();
  }, [route]);

  return (
    <Layouts>
      <View style={styles.continue}>
        <View style={styles.spinnerOverlay}>
          <Spinner />
        </View>
      </View>
    </Layouts>
  );
};

const styles = StyleSheet.create({
  continue: {
    flex: 1,
    paddingTop: '30%',
    paddingHorizontal: 20,
    marginBottom: '30%',
  },
  spinnerOverlay: {
    ...StyleSheet.absoluteFillObject,
    // backgroundColor: 'rgba(255,255,255,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99,
  },
  title: {
    fontSize: scale(25),
    fontWeight: 'bold',
    marginBottom: 8,
  },
  text: {
    fontSize: scale(14),
    textAlign: 'left',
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
export default Logout;
