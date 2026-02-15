import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Modal,
  FlatList,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import { Text, HelperText, TextInput } from 'react-native-paper';
import { scale } from 'react-native-size-matters';

interface Option {
  label: string;
  value: string | number;
}

interface DropdownProps {
  label: string;
  placeholder?: string;
  value: string | number;
  options: Option[];
  onSelect: (value: string | number, item?: any) => void;
  error?: string;
  touched?: boolean;
  inputStyle?: object; // ✅ custom input box style
  labelStyle?: object; // ✅ custom label text style
  isRequired?: boolean; // ✅ optional required asterisk
}

const Dropdown2: React.FC<DropdownProps> = ({
  label,
  placeholder,
  value,
  options,
  onSelect,
  error,
  touched,
  inputStyle,
  labelStyle,
  isRequired,
}) => {
  const [visible, setVisible] = useState(false);

  const openDropdown = () => setVisible(true);
  const closeDropdown = () => setVisible(false);

  const selectedLabel = options?.find(opt => opt.value === value)?.label || '';

  return (
    <View style={styles.container}>
      {/* Label */}
      <Text style={[styles.label, labelStyle]}>
        {label}
        {isRequired && <Text style={styles.required}> *</Text>}
      </Text>

      {/* Touchable fake input */}
      <TouchableOpacity activeOpacity={0.8} onPress={openDropdown}>
        <View style={[styles.fakeInput, inputStyle]}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              styles.selectedText,
              !selectedLabel && { color: '#999' }, // Placeholder color
            ]}
          >
            {selectedLabel || placeholder || ''}
          </Text>

          <View style={styles.iconContainer}>
            <TextInput.Icon onPress={openDropdown} icon="menu-down" size={24} />
          </View>
        </View>
      </TouchableOpacity>

      {/* Dropdown modal */}
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={closeDropdown}
      >
        <TouchableWithoutFeedback onPress={closeDropdown}>
          <View style={styles.overlay} />
        </TouchableWithoutFeedback>

        <View style={styles.dropdownContainer}>
          <View style={styles.dropdown}>
            <FlatList
              data={options}
              keyExtractor={item => item.value.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    onSelect(item.value, item);
                    closeDropdown();
                  }}
                  style={styles.item}
                >
                  <Text style={styles.itemText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* Error */}
      {touched && error && <HelperText type="error">{error}</HelperText>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: scale(16),
  },
  label: {
    fontSize: scale(13),
    color: '#374151',
    marginBottom: 4,
    fontWeight: '500',
  },
  required: {
    color: 'red',
    fontSize: scale(12),
  },
  fakeInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 10,
    backgroundColor: 'white',
    height: scale(45),
    paddingHorizontal: 12,
  },
  selectedText: {
    flex: 1,
    fontSize: scale(13),
    color: '#101828',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  dropdownContainer: {
    position: 'absolute',
    top: '30%',
    left: '5%',
    right: '5%',
    zIndex: 1000,
  },
  dropdown: {
    backgroundColor: 'white',
    borderRadius: 8,
    maxHeight: 250,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  itemText: {
    fontSize: scale(13),
    color: '#101828',
  },
});

export default Dropdown2;
