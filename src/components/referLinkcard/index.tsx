import React from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import Toast from 'react-native-root-toast';
import {
  Image,
  StyleSheet,
  Touchable,
  TouchableOpacity,
  View,
  ToastAndroid,
} from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import { scale } from 'react-native-size-matters';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface Props {
  title: string;
  showImage?: boolean;
  subtitle: string;
  description: string;
  buttonLabel: string;
  onPress: () => void;
  buttonStyle?: object;
  buttonColor?: string;
  labelStyle?: object; // optional if you also want this customizable
}

const ReferLinkcard: React.FC<Props> = ({
  title,
  subtitle,
  description,
  buttonLabel,
  onPress,
  buttonStyle,
  buttonColor = '#F27C28', // default fallback
  labelStyle,
  showImage = true,
}) => {
  const copyToClipboard = () => {
    Clipboard.setString(description);
    Toast.show('Copied to clipboard!', {
      duration: Toast.durations.SHORT,
      position: Toast.positions.BOTTOM,
    });
  };
  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.titleRow}>
          {showImage && (
            <Image
              source={require('../../../assets/gift.png')}
              style={{ width: 20, height: 20 }}
            />
          )}
          <Text variant="titleLarge" style={styles.title}>
            {title}
          </Text>
        </View>

        <Text style={styles.subtitle}>{subtitle}</Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text style={styles.description}>{description}</Text>
          <TouchableOpacity onPress={copyToClipboard}>
            <Image
              source={require('../../../assets/copy.png')}
              style={{ width: 30, height: 30 }}
            />
          </TouchableOpacity>
        </View>
      </Card.Content>
    </Card>
  );
};

export default ReferLinkcard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    marginVertical: 3,
    backgroundColor: '#ffffff',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: {
    marginLeft: 8,
    fontWeight: '700',
  },
  subtitle: {
    color: '#667085',
    fontSize: 16,
    marginBottom: 12,
  },
  description: {
    color: '#667085',
    fontSize: 16,
    maxWidth: '80%',
  },
  button: {
    borderRadius: 12,
    maxWidth: 220,
    alignSelf: 'center',
    paddingHorizontal: 0,
  },
});
