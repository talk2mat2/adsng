import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Modal,
  FlatList,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import { TextInput, Text, HelperText } from 'react-native-paper';
import { scale } from 'react-native-size-matters';

interface DropdownProps {
  label: string;
  placeholder?: string;
  value: string;
  options: string[];
  onSelect: (value: string) => void;
  error?: string;
  touched?: boolean;
}

const Dropdown: React.FC<DropdownProps> = ({
  label,
  placeholder,
  value,
  options,
  onSelect,
  error,
  touched,
}) => {
  const [visible, setVisible] = useState(false);

  const openDropdown = () => setVisible(true);
  const closeDropdown = () => setVisible(false);

  return (
    <View style={styles.container}>
      {/* Label */}
      <Text style={styles.label}>{label}</Text>

      {/* Entire input pressable */}
      <TouchableOpacity activeOpacity={0.8} onPress={openDropdown}>
        <View pointerEvents="none">
          <TextInput
            style={styles.input}
            mode="outlined"
            placeholder={placeholder}
            value={value}
            editable={false}
            right={<TextInput.Icon icon="menu-down" />}
            theme={{
              colors: { outline: '#10182833', background: 'white' },
            }}
          />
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
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    onSelect(item);
                    closeDropdown();
                  }}
                  style={styles.item}
                >
                  <Text style={styles.itemText}>{item}</Text>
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
    height: 45,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  dropdownContainer: {
    position: 'absolute',
    top: '30%', // adjust depending on where you want the dropdown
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

export default Dropdown;
