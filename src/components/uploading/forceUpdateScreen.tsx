import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { theme as themeColor } from '../../theme';
import { env } from '../../env';
const PLAYSTORE_URL = env.googlePlayLink;

const ForceUpdateScreen = ({ onCancel }: { onCancel?: () => void }) => {
  const openStore = () => {
    Linking.openURL(PLAYSTORE_URL);
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          width: '100%',
          paddingHorizontal: '20%',
        }}
      >
        <TouchableOpacity onPress={onCancel}>
          <Text style={{ fontSize: 30, color: '#000', fontWeight: '500' }}>
            x
          </Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.title}>Update Required</Text>

      <Text style={styles.message}>
        A new version of CNQuote Request App is available.
        {'\n\n'}Please update the app to continue using it.
      </Text>

      <TouchableOpacity style={styles.button} onPress={openStore}>
        <Text style={styles.buttonText}>Update on Play Store</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ForceUpdateScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
  },
  button: {
    backgroundColor: themeColor.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
