import React from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Card,
  Text,
  Divider,
  TouchableRipple,
  useTheme,
} from 'react-native-paper';
import { scale } from 'react-native-size-matters';
import moment from 'moment';
import { LoginHistoryItem } from '../../interfaces/loginhistory';

export type SignInHistoryItem = {
  id: string | number;
  location: string;
  browser: string;
  device: string;
  ip: string;
  loginDate: string;
  status: 'Active' | 'Inactive' | string;
};

/**
 * Reusable single history item card.
 * Now formats created_at using Moment for a readable date & time.
 */
export function SignInHistoryItemCard({
  item,
  onSignOut,
}: {
  item: LoginHistoryItem;
  onSignOut?: (id: string | number) => void;
}) {
  const theme = useTheme();

  const formattedDate = moment(item.created_at).isValid()
    ? moment(item.created_at).format('MMM D, YYYY • h:mm A')
    : 'Invalid date';

  return (
    <Card
      style={[styles.card, { backgroundColor: theme.colors.background }]}
      mode="contained"
    >
      <View style={styles.rowWrap}>
        <View style={styles.content}>
          <View style={styles.row}>
            <Text style={styles.label}>Location:</Text>
            <Text style={styles.value}>{item.location || '-'}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Browser:</Text>
            <Text style={styles.value}>
              {item.browser} {item.user_agent}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Device:</Text>
            <Text style={styles.value}>{item.device || '-'}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>IP:</Text>
            <Text style={styles.value}>{item.ip_address || '-'}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Login date:</Text>
            <Text style={styles.value}>{formattedDate}</Text>
          </View>

          <View style={styles.rowBottom}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.label}>Status:</Text>
              <Text
                style={[
                  styles.value,
                  {
                    color: item.is_logged_in
                      ? theme.colors.primary
                      : theme.colors.error,
                  },
                ]}
              >
                {item.is_logged_in ? 'Active' : 'Not active'}
              </Text>
            </View>
          </View>

          <View style={{ marginTop: 20, marginBottom: scale(10) }}>
            <TouchableRipple
              onPress={() => onSignOut?.(item.id)}
              borderless
              rippleColor={theme.colors.backdrop}
            >
              <Text style={styles.signOut}>Sign Out</Text>
            </TouchableRipple>
          </View>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    elevation: 1,
    overflow: 'hidden',
  },
  rowWrap: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  content: {
    flex: 1,
    padding: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  rowBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  label: {
    width: 100,
    fontSize: scale(13),
    color: '#344054',
    fontWeight: '600',
  },
  value: {
    flex: 1,
    fontSize: scale(13),
    color:"#667085"
  },
  signOut: {
    color: '#d32f2f',
    fontWeight: '600',
  },
});
