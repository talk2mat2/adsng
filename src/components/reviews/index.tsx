import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import { useEffect } from 'react';
import { useAlertModal } from '../../hooks/useAlertModals';
import ReviewModal from '../ReviewModal';

const LAUNCH_KEY = 'APP_LAUNCH_COUNT';
const REVIEW_SHOWN_KEY = 'REVIEW_ALREADY_SHOWN';

const Reviews = () => {
  const { openModal, closeModal, ModalWrapper } = useAlertModal();
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  useEffect(() => {
    const checkLaunchCount = async () => {
      const alreadyShown = await AsyncStorage.getItem(REVIEW_SHOWN_KEY);
      let timRef:any
      // Never show again if already shown
      if (alreadyShown === 'true') return;

      const launches = await AsyncStorage.getItem(LAUNCH_KEY);
      const count = Number(launches || 0) + 1;

      await AsyncStorage.setItem(LAUNCH_KEY, String(count));

      // Show only on 3rd launch
      if (count === 3) {
        timRef = setTimeout(() => {
          openModal();
        }, 2000);
        await AsyncStorage.setItem(REVIEW_SHOWN_KEY, 'true');
      }
      return () => {
        if (timRef) clearTimeout(timRef);
      };
    };

    checkLaunchCount();
  }, []);

  return (
    <ModalWrapper>
      <ReviewModal goBack={closeModal} navigation={navigation} />
    </ModalWrapper>
  );
};

export default Reviews;
