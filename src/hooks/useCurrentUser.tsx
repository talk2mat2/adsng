import { useDispatch, useSelector } from 'react-redux';
import { IUser } from '../interfaces/user';
import { logOut } from '../redux/reducers/usersSlice';
import { removeToken } from '../helpers';
import {
  CommonActions,
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import { showToast } from '../helpers/toast';
import { clearNotifications } from '../redux/reducers/notificationSlice';
import { useLogoutMutation } from '../services';
import { useState } from 'react';

export const useCurrentUser = () => {
  const currentUser = useSelector(({ user }: { user: IUser }) => user);

  const { data, isLoggedIn, role, onboarded, referral_code } = currentUser;
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const dispatch = useDispatch();
  const [logout] = useLogoutMutation();
  const [logoutLoading, setLogoutloading] = useState(false);

  const handleLogout = async () => {
    setLogoutloading(true);
    try {
      await logout();
    } catch (e) {
      console.log(e);
    } finally {
      setLogoutloading(false);
      dispatch(clearNotifications());
      dispatch(logOut());
      removeToken();
      setTimeout(() => {
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          }),
        );
        // showToast({ message: 'logged out.', type: 'success' });
      }, 1000);
    }
  };

  return {
    handleLogout,
    data,
    logoutLoading,
    isLoggedIn,
    role,
    onboarded,
    referral_code,
  };
};
