import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { Card, Text, Chip, Button, useTheme } from 'react-native-paper';
import { scale } from 'react-native-size-matters';
import moment from 'moment';

interface RequestCardProps {
  name: string;
  avatar: string;
  title: string;
  status1?: string;
  status2?: string;
  priceType?: string;
  date?: string;
  postedTime?: string | Date;
  onEdit?: () => void;
  onDelete?: () => void;
}

const RequestCard2: React.FC<RequestCardProps> = ({
  name,
  avatar,
  title,
  status1 = 'Open',
  status2 = 'Pending',
  priceType = 'Negotiable',
  date,
  postedTime,
  onEdit,
  onDelete,
}) => {
  const theme = useTheme();

  return (
    <Card style={styles.card}>
      <Card.Content>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Image source={{ uri: avatar }} style={styles.avatar} />
            <View>
              <Text style={styles.name}>{name}</Text>
              <View style={styles.statusRow}>
                <Chip compact style={[styles.chip, { backgroundColor: '#EAF7EE' }]}>
                  <Text style={{ color: '#1E7D35', fontSize: 12 }}>{status1}</Text>
                </Chip>
                <Chip compact style={[styles.chip, { backgroundColor: '#F9F3E1' }]}>
                  <Text style={{ color: '#7D6521', fontSize: 12 }}>{status2}</Text>
                </Chip>
              </View>
            </View>
          </View>
        </View>

        {/* Title and Price */}
        <Text style={styles.title}>{title}</Text>
        <View style={styles.row}>
          <Chip compact style={[styles.negotiableChip]}>
            <Text style={{ color: '#B65C2D', fontSize: 12 }}>{priceType}</Text>
          </Chip>
          {date && (
            <View style={styles.dateRow}>
              <Text style={styles.dateText}>{moment(date).format('DD/MM/YYYY')}</Text>
            </View>
          )}
        </View>

        <View style={styles.divider} />

        {/* Footer */}
        <View style={styles.footer}>
          <Chip
            compact
            style={[styles.postedChip, { backgroundColor: '#F1F1F1' }]}
            icon="calendar-clock"
          >
            <Text style={{ fontSize: 12 }}>
              Posted {moment(postedTime).fromNow()}
            </Text>
          </Chip>

          <View style={styles.actions}>
            <Button
              mode="contained"
              onPress={onEdit}
              buttonColor="#E78B2F"
              textColor="white"
              style={styles.btn}
              labelStyle={{ fontSize: 13 }}
            >
              Edit
            </Button>
            <Button
              mode="contained"
              onPress={onDelete}
              buttonColor="#D9534F"
              textColor="white"
              style={styles.btn}
              labelStyle={{ fontSize: 13 }}
            >
              Delete
            </Button>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: scale(8),
    borderRadius: scale(10),
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
  },
  avatar: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
  },
  name: {
    fontWeight: '600',
    fontSize: 14,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: scale(4),
    gap: scale(6),
  },
  chip: {
    height: scale(24),
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginVertical: scale(6),
  },
  negotiableChip: {
    backgroundColor: '#F8E5D6',
    height: scale(26),
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: scale(8),
  },
  dateText: {
    fontSize: 12,
    color: '#555',
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
    marginVertical: scale(10),
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postedChip: {
    height: scale(26),
  },
  actions: {
    flexDirection: 'row',
    gap: scale(8),
  },
  btn: {
    borderRadius: scale(6),
    height: scale(34),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default RequestCard2;
