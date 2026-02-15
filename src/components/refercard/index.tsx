import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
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
  subtitleStyle?: object;
  decriptionStyle?: object;
  buttonColor?: string;
  labelStyle?: object; // optional if you also want this customizable
}

const ReferCard: React.FC<Props> = ({
  title,
  subtitle,
  description,
  buttonLabel,
  onPress,
  buttonStyle,
  decriptionStyle,
  subtitleStyle,

  buttonColor = '#F27C28', // default fallback
  labelStyle,
  showImage = true,
}) => {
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

        {subtitle && (
          <Text style={[styles.subtitle, subtitleStyle]}>{subtitle}</Text>
        )}

        <Text style={[styles.description, decriptionStyle]}>{description}</Text>
        <Button
          mode="contained"
          onPress={onPress}
          style={[styles.button, buttonStyle]}
          labelStyle={[{ fontSize: scale(15), fontWeight: '800' }, labelStyle]}
          contentStyle={{ paddingVertical: 4, paddingHorizontal: 0 }}
          buttonColor={buttonColor}
        >
          {buttonLabel}
        </Button>
      </Card.Content>
    </Card>
  );
};

export default ReferCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    paddingVertical: 10,
    marginVertical: 10,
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
    marginBottom: 30,
  },
  button: {
    borderRadius: 12,
    maxWidth: 220,
    alignSelf: 'center',
    paddingHorizontal: 0,
  },
});
