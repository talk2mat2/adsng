import { StyleSheet, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { Text } from 'react-native-paper';
import { theme as themeColor } from '../../theme';
import React from 'react';
import { scale } from 'react-native-size-matters';

type buttonType = 'outlined' | 'filled';

interface ButtonsProps {
  onPress?: () => void;
  title: string;
  type?: buttonType;
  children?: React.ReactNode;
  buttonStyle?: ViewStyle | ViewStyle[];
  textStyle?: TextStyle | TextStyle[];
  disabled?: boolean; 
}

const Buttons = ({
  onPress,
  title,
  type = 'filled',
  children,
  buttonStyle,
  textStyle,
  disabled = false, // ✅ default false
}: ButtonsProps) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        type === 'outlined' && styles.outlined,
        disabled && (type === 'outlined' ? styles.disabledOutlined : styles.disabled),
        buttonStyle,
      ]}
      onPress={!disabled ? onPress : undefined} // ✅ disable press when true
      activeOpacity={disabled ? 1 : 0.7} // ✅ no opacity feedback if disabled
      disabled={disabled}
    >
      {children && children}
      <Text
        style={[
          type === 'outlined' ? styles.buttonTextOutlined : styles.buttonText,
          disabled && styles.textDisabled,
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: themeColor.colors.primary,
  
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    minWidth: 120,
    minHeight:scale(36),
    flexDirection: 'row',
  },
  outlined: {
    borderColor: themeColor.colors.gray,
    borderWidth: 2,
    backgroundColor: themeColor.colors.background,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: scale(13),
  },
  buttonTextOutlined: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: scale(13),
  },
  // ✅ Disabled styles
  disabled: {
    backgroundColor: '#cccccc',
  },
  disabledOutlined: {
    borderColor: '#cccccc',
    backgroundColor: '#f5f5f5',
  },
  textDisabled: {
    color: '#888888',
  },
});

export default Buttons;
