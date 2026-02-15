import moment from 'moment';
import { useState } from 'react';
import { View } from 'react-native';
import { List, Text, Divider } from 'react-native-paper';
import { scale, ScaledSheet } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';

const RenderReferItem = ({ item }: { item: any }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isExpanded = expandedId === item.id;
  const fullName = `${item.first_name} ${item.last_name}`;
  const totalReward =
    Number(item.active_advert_rewards || 0) +
    Number(item.active_promotional_rewards || 0);

  return (
    <List.Accordion
      title={fullName}
      theme={{
        colors: {
          primary: 'transparent',
        },
      }}
      description={
        true && (
          <View>
            <Text style={{ fontSize: 12, color: '#666' }}>
              {moment(item.created_at).fromNow()}
            </Text>

            {/* <Text
              numberOfLines={1}
              style={{ fontSize: 14, marginTop: 4, fontWeight: '600' }}
            >
              ₦{totalReward.toLocaleString()}
            </Text> */}
            <Text
              numberOfLines={1}
              style={{ fontSize: 14, marginTop: 4, fontWeight: '600' }}
            >
              {item?.email}
            </Text>
          </View>
        )
      }
      expanded={isExpanded}
      onPress={() => setExpandedId(isExpanded ? null : item.id)}
      titleStyle={styles.title}
      descriptionStyle={styles.date}
      style={styles.item}
      right={() => null}
      // right={props => (
      //   <List.Icon {...props} icon={isExpanded ? 'chevron-up' : 'chevron-down'} />
      // )}
    >
      <View></View>
      {/* Accordion Content */}
    </List.Accordion>
  );
};

export default RenderReferItem;

const styles = ScaledSheet.create({
  item: {
    backgroundColor: '#f7f7f7',
    marginBottom: 6,
    borderRadius: 8,
  },
  title: {
    fontSize: scale(14),
    fontWeight: '700',
    color: themeColor.colors.darkText,
  },
  date: {
    fontSize: scale(11),
    color: '#888',
  },
  detailContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  bold: {
    fontWeight: '700',
  },
  statusBadge: {
    backgroundColor: '#3BAA4A',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
  },
});
