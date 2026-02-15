import { useEffect } from 'react';
import { PlayInstallReferrer } from 'react-native-play-install-referrer';
import { useDispatch } from 'react-redux';
import { updateReferralCode } from '../../redux/reducers/usersSlice';
import { useCurrentUser } from '../useCurrentUser';

export const useReferrer = () => {
  const dispatch = useDispatch();
  const { referral_code } = useCurrentUser();

  useEffect(() => {
    const getRef = () => {
      if (!PlayInstallReferrer) {
        console.log('referral not available');
        return;
      }
      try {
        PlayInstallReferrer?.getInstallReferrerInfo((info, error) => {
          // console.log('Install referrer info:', info);
          if (info?.installReferrer && !referral_code) {
            const params = new URLSearchParams(info.installReferrer);
            const refCode = params.get('ref');
            // console.log('refcode', refCode);
            if (!refCode) {
              return;
            }
            dispatch(updateReferralCode(refCode));
          }
        });
      } catch (e) {
        console.log('No referrer found', e);
      }
    };
    getRef();
  }, []);
};
