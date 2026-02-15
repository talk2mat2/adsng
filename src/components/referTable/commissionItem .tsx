import moment from 'moment';
import { useState } from 'react';
import { View } from 'react-native';
import { List, Text, Divider } from 'react-native-paper';
import { scale, ScaledSheet } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';

const CommissionItem = ({ item }: { item: any }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isExpanded = expandedId === item.id;

  const handlePress = () => {
    setExpandedId(isExpanded ? null : item.id);
  };

  const formattedDate = moment(item.created_at).format('DD MMM YYYY');

  return (
    <List.Accordion
      title={`Referred Person: ${item.referred?.first_name ?? ''}`}
      description={
        !isExpanded && (
          <Text style={{ fontSize: 12, color: '#555' }}>
            Plan Paid For: ₦{Number(item.original_amount).toLocaleString()}
          </Text>
        )
      }
      expanded={isExpanded}
      onPress={handlePress}
      titleStyle={styles.title}
      descriptionStyle={styles.desc}
      style={styles.item}
      right={props => (
        <List.Icon
          {...props}
          icon={isExpanded ? 'chevron-up' : 'chevron-down'}
        />
      )}
    >
      {/* Accordion Content */}
      <View style={styles.detailContainer}>
        {/* Plan Paid For */}
        <Row
          label="Plan Paid For"
          value={`₦${Number(item.original_amount).toLocaleString()}`}
        />

        {/* Commission Rate */}
        <Row label="Commission Rate" value={`${item.commission_rate}%`} />

        {/* Expected Reward */}
        <Row
          label="Expected Reward"
          value={`₦${Number(item.commission_amount).toLocaleString()}`}
        />

        {/* Status with badge */}
        <Row
          label="Status"
          value={
            <Text
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    item.status?.toLowerCase() === 'paid'
                      ? '#3BAA4A'
                      : item.status?.toLowerCase() === 'pending'
                      ? '#F1A700'
                      : '#666',
                },
              ]}
            >
              {item.status}
            </Text>
          }
        />

        {/* Date */}
        <Row label="Date" value={formattedDate} />

        <Divider style={{ marginTop: 10 }} />
      </View>
    </List.Accordion>
  );
};

/* Helper row component */
const Row = ({ label, value }: { label: string; value: any }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    {typeof value === 'string' || typeof value === 'number' ? (
      <Text style={styles.value}>{value}</Text>
    ) : (
      value
    )}
  </View>
);

export default CommissionItem;

const styles = ScaledSheet.create({
  item: {
    backgroundColor: '#f7f7f7',
    marginBottom: 8,
    borderRadius: 10,
  },
  title: {
    fontSize: scale(14),
    fontWeight: '700',
    color: themeColor.colors.darkText,
  },
  desc: {
    fontSize: scale(12),
    color: '#666',
  },
  detailContainer: {
    padding: 16,
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    fontSize: scale(13),
    color: '#444',
  },
  value: {
    fontSize: scale(13),
    color: '#111',
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    color: '#fff',
    borderRadius: 6,
    overflow: 'hidden',
    fontSize: scale(11),
    textAlign: 'center',
    width: 80,
  },
});
