import React, { useState, useRef } from 'react';
import {
  Modal,
  Animated,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

const { height } = Dimensions.get('window');

interface UseAlertModalProps {
  modalContentStyle?: ViewStyle | ViewStyle[];
}

export const useAlertModal = ({ modalContentStyle }: UseAlertModalProps = {}) => {
  const [visible, setVisible] = useState(false);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(height)).current;

  const openModal = () => {
    setVisible(true);
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        damping: 16,
        stiffness: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeModal = () => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: height,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => setVisible(false));
  };

  const ModalWrapper = ({ children }: { children: React.ReactNode }) => {
    if (!visible) return null;

    return (
      <Modal
        onRequestClose={closeModal}
        transparent
        visible={visible}
        animationType="none"
      >
        {/* Backdrop */}
        <Animated.View
          style={[
            styles.backdrop,
            {
              opacity: opacity.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.5],
              }),
            },
          ]}
        >
          <TouchableOpacity style={{ flex: 1 }} onPress={closeModal} />
        </Animated.View>

        {/* Centered container */}
        <View style={styles.centerContainer}>
          <Animated.View
            style={[
              styles.modalContent,
              { transform: [{ translateY }] },
              { opacity },
              modalContentStyle, // ✅ apply styles from props here
            ]}
          >
            {children}
          </Animated.View>
        </View>
      </Modal>
    );
  };

  return { openModal, closeModal, ModalWrapper };
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'black',
  },
  centerContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
  },
});
