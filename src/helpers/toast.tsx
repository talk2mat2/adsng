// eslint-disable-next-line import/no-extraneous-dependencies
import { MessageType, showMessage } from 'react-native-flash-message';
import { scale } from 'react-native-size-matters';

import { FlashMessageProps } from 'react-native-flash-message';

type ToastProps = {
  message: string;
  type?: MessageType;
} & Partial<FlashMessageProps>;

export const showToast = ({
  message,
  type = 'default',
  autoHide = true,
  duration,
  position = 'top',
  ...restProps
}: ToastProps) => {
  const defaultMessage = 'An error occurred. Please try again.';
  const isMessageString = typeof message === 'string';

  showMessage({
    animated: true,
    animationDuration: 350,
    message: '',
    duration: duration ?? 5000,
    description: isMessageString ? message : defaultMessage,
    type,
    floating: false,
    autoHide,
    position, // 👈 specify position here
    textStyle: {
      fontSize: scale(14),
      lineHeight: scale(21),
    },
    ...restProps,
  });
};
