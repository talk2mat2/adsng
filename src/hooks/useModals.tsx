import React, { useState, useRef } from 'react';
import {
  Modal,
  Animated,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  View,
} from 'react-native';

const { height } = Dimensions.get('window');

export const useAnimatedModal = () => {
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

        <Animated.View
          style={[
            styles.modalContent,
            { transform: [{ translateY }] },
            { opacity },
          ]}
        >
          {children}
        </Animated.View>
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
  modalContent: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
});
