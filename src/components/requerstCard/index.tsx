import * as React from 'react';
import {
  useNavigation,
  NavigationProp,
  ParamListBase,
} from '@react-navigation/native';
import { FlatList, Pressable, View } from 'react-native';
import { Card, Avatar, Text, Button, Chip, useTheme } from 'react-native-paper';
import AntDesign from 'react-native-vector-icons/Feather';
import {
  QuoteRequest,
  QuoteRequestsResponse,
} from '../../interfaces/quoteResponse';
import moment from 'moment';
import { scale } from 'react-native-size-matters';
type Request = {
  id: string;
  name: string;
  role: string;
  location: string;
  description: string;
  image: string;
};

export const RequestItemCards = ({ item }: { item: QuoteRequest }) => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  return (
    <Card
      style={{
        marginVertical: 8,
        marginHorizontal: 12,
        borderRadius: 12,
        backgroundColor: theme.colors.background,
      }}
    >
      <Card.Content>
        {/* Top Row */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Avatar.Image
              source={{ uri: item.user?.profile_picture }}
              size={50}
            />
            <Text style={{ marginLeft: 8, fontWeight: 'bold' }}>
              {item.user?.first_name}
            </Text>
          </View>
          <Chip
            icon={() => (
              <View
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor:
                    item.status === 'pending' ? 'orange' : 'green',
                  alignSelf: 'center',
                  marginTop: 1,
                }}
              />
            )}
            compact
            style={{
              backgroundColor:
                item.status?.toLowerCase() === 'pending'
                  ? '#FFF5E1'
                  : '#E6F9EC',
              height: 28,
              alignItems: 'center', // ensures vertical centering of content
            }}
            textStyle={{
              color:
                item.status?.toLowerCase() === 'pending' ? '#F28C28' : 'green',
              fontSize: 12,
              marginTop: 1, // helps balance text vertically with icon
            }}
          >
            {item.status}
          </Chip>
        </View>

        {/* Title */}
        <Text style={{ marginTop: 12, fontSize: 18, fontWeight: 'bold' }}>
          {item.expertise}
        </Text>

        {/* Price + Date */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 12,
          }}
        >
          {item?.budget ? (
            <Text
              style={{
                color: theme.colors.primary,
                fontWeight: 'bold',
                fontSize: 16,
              }}
            >
              ₦{Number(item.budget).toLocaleString()}
            </Text>
          ) : (
            <Chip
              icon={() => (
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: 'orange',
                    alignSelf: 'center',
                    marginTop: 1,
                  }}
                />
              )}
              compact
              style={{
                backgroundColor: "#FFF5E1",
                height: 28,
                alignItems: 'center', // ensures vertical centering of content
              }}
              textStyle={{
                color: '#F28C28',
                fontSize: 12,
                marginTop: 1, // helps balance text vertically with icon
              }}
            >
              Negotiable
            </Chip>
          )}
          {/* <MaterialCommunityIcons
            name="clock-outline"
            size={16}
            style={{ marginLeft: 12, marginRight: 4 }}
          /> */}
          <AntDesign
            name="clock"
            style={{ marginLeft: 12, marginRight: 4 }}
            size={20}
          />
          <Text style={{fontSize:scale(11)}}>{moment(item.start_date).format('MMM D, YYYY • h:mm A')}</Text>
        </View>

        {/* Footer */}
        <View
          style={{
            flexDirection: 'row',
            marginTop: 14,
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Chip
            icon="calendar"
            style={{
              backgroundColor: '#f2f2f2',
              maxWidth: scale(150),
            }}
            textStyle={{ fontSize: 12 }}
          >
            Posted {moment(item.created_at).fromNow()}
          </Chip>

          {/* <Button
            mode="contained"
            style={{
              borderRadius: 8,
              backgroundColor: theme.colors.primary,
              maxWidth: scale(130),
              height: 40,
            }}
            labelStyle={{ fontWeight: 'bold', fontSize: scale(9) }}
            onPress={() => navigation?.navigate('RequestDetails', { item })}
          ></Button> */}
          <Pressable
            onPress={() => navigation?.navigate('RequestDetails', { item })}
          >
            <View
              style={{
                backgroundColor: theme.colors.primary,
                paddingVertical: 10,
                borderRadius: 8,
                paddingHorizontal: 8,
                elevation: 1,
              }}
            >
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: scale(10),
                  color: theme.colors.background,
                }}
              >
                View Quote Details
              </Text>
            </View>
          </Pressable>
        </View>
      </Card.Content>
    </Card>
  );
};
