import React, { useState } from 'react';
import { View, StyleSheet, Text, TextStyle, ViewStyle } from 'react-native';
import { TextInput } from 'react-native-paper';
import { useField } from 'formik';
import { scale, verticalScale } from 'react-native-size-matters';

interface FormInputProps {
  name: string;
  label: string;
  onFocus?: any;
  numberOfLines?: number;
  placeholder?: string;
  isPassword?: boolean;
  multiline?: boolean;
  disabled?: boolean;
  isRequired?: boolean;
  readOnly?: boolean;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  labelStyle?: TextStyle; // optional custom label style
  inputStyle?: ViewStyle; // optional custom input style
}

const FormInput: React.FC<FormInputProps> = ({
  name,
  label,
  placeholder,
  multiline = false,
  isPassword,
  isRequired,
  keyboardType = 'default',
  labelStyle,
  onFocus,
  disabled = false,
  inputStyle,
  readOnly = false,
  numberOfLines = 1,
}) => {
  const [field, meta, helpers] = useField(name);
  const [secureText, setSecureText] = useState(isPassword ?? false);

  const handleChange = (text: string) => {
    if (readOnly) {
      return;
    }
    if (keyboardType === 'numeric' || keyboardType === 'phone-pad') {
      const numericValue = text.replace(/[^0-9]/g, '');
      helpers.setValue(numericValue);
    } else {
      helpers.setValue(text);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, labelStyle]}>
        {label}
        {isRequired && (
          <Text
            style={{
              color: 'red',
              fontSize: scale(10),
              fontWeight: 'bold',
              marginLeft: 1,
            }}
          >
            *
          </Text>
        )}
      </Text>
      <TextInput
        onFocus={onFocus}
        placeholder={placeholder}
        value={field.value}
        disabled={disabled}
        multiline={multiline}
        numberOfLines={numberOfLines}
        onChangeText={handleChange}
        outlineColor="#D0D5DD" // default border color
        activeOutlineColor="#4A90E2" // when focused
        onBlur={() => helpers.setTouched(true)}
        secureTextEntry={secureText}
        mode="outlined"
        theme={{ colors: { outline: '#10182833' }, roundness: 10 }}
        error={!!(meta.touched && meta.error)}
        keyboardType={keyboardType}
        right={
          isPassword ? (
            <TextInput.Icon
              icon={secureText ? 'eye-off' : 'eye'}
              onPress={() => setSecureText(!secureText)}
            />
          ) : null
        }
        style={[styles.input, inputStyle]}
      />

      {meta.touched && meta.error ? (
        <Text style={styles.error}>{meta.error}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: scale(13),
    color: '#374151',
    marginBottom: 4,
    fontWeight: '500',
  },
  input: {
    backgroundColor: 'white',
    borderColor: '#D0D5DD',
    borderRadius: 10,
    height: verticalScale(38),
  },
  error: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
});

export default FormInput;
