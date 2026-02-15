import { useState, useCallback, useEffect } from 'react';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { GoogleSignInResponse } from '../../interfaces/user';
import { showToast } from '../../helpers/toast';
import { env } from '../../env';

export const useGoogleSignIn = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Configure Google Sign-In once
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: env.webClientId,
      iosClientId: env.iosClientId,
      offlineAccess: true,
    });
  }, []);

  // Main sign-in function
  const signIn = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      const userInfo = await GoogleSignin.signIn();
      console.log('Google sign-in successful:', userInfo);
      setUser(userInfo);

      return userInfo;
    } catch (err: any) {
      console.log(err)
      if (err.code === statusCodes.SIGN_IN_CANCELLED) {
        setError('Sign in cancelled');
      } else if (err.code === statusCodes.IN_PROGRESS) {
        setError('Sign in already in progress');
      } else if (err.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        setError('Play services not available');
      } else {
        setError(err.message);
      }
      showToast({ message: error || 'Google sign-in failed', type: 'danger' });
      console.log('Google sign-in error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    try {
      await GoogleSignin.signOut();
      setUser(null);
    } catch (err: any) {
      console.log('Google sign-out error:', err);
    }
  }, []);

  return {
    user: user as GoogleSignInResponse,
    loading,
    error,
    signIn,
    signOut,
  };
};
