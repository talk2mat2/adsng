import React, { useState } from 'react';
import { View, ActivityIndicator, Platform, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

interface PaystackPaymentProps {
  authorizationUrl: string;
  onPaymentComplete: (reference: string) => void;
}

const PaystackPayment = ({
  authorizationUrl,
  onPaymentComplete,
}: PaystackPaymentProps) => {
  const [loading, setLoading] = useState(true);

  const handleNavChange = (navState: any) => {
    const { url } = navState;
    console.log('Navigated to:', navState.url); // 👈 add this

    // 👇 Replace this with the same callback URL you passed to Paystack
    const redirectBaseUrl = 'https://www.connectnigeria.com';

    // Check if Paystack redirected to your callback
    if (url.startsWith(redirectBaseUrl)) {
      const referenceMatch = url.match(/[?&]reference=([^&]+)/);
      const reference = referenceMatch
        ? decodeURIComponent(referenceMatch[1])
        : '';
      setTimeout(() => onPaymentComplete(reference), 800);
    }
  };

  return (
    <View style={styles.container}>
      {loading && (
        <ActivityIndicator size="large" color="#008CBA" style={styles.loader} />
      )}
      <WebView
        source={{ uri: authorizationUrl }}
        onLoadEnd={() => setLoading(false)}
        onNavigationStateChange={handleNavChange}
        javaScriptEnabled
        domStorageEnabled
        startInLoadingState
        scalesPageToFit={Platform.OS === 'android'}
        style={styles.webview}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '90%',
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  loader: {
    position: 'absolute',
    top: '45%',
    alignSelf: 'center',
    zIndex: 10,
  },
  webview: {
    flex: 1,
  },
});

export default PaystackPayment;
