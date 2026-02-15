import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import * as React from 'react';
import { FlatList, View } from 'react-native';
import { Card, Avatar, Text, Button, useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { QuoteRequest, ServiceProvider } from '../../interfaces/quoteres';
import { scale } from 'react-native-size-matters';

const DATA = [
  {
    id: '1',
    name: 'Olaifa Promise',
    role: 'Barber',
    location: 'Lagos Nigeria',
    description: 'Intelligent Barbers for decades',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
];

const ResponseCard = ({ item }: { item: ServiceProvider }) => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const rating = Math.min(
    5,
    Math.round(parseFloat(item?.business?.average_rating)),
  );
  return (
    <Card
      style={{
        margin: 10,
        borderRadius: 12,
        paddingBottom:20,
        padding: 10,
        backgroundColor: theme.colors.background,
      }}
    >
      <Card.Title
        title={''}
        subtitle={item.business?.name}
        subtitleStyle={{marginLeft:scale(3)}}
        left={props => (
          <Avatar.Image
            {...props}
            source={{ uri: item?.business?.logo||"" }}
            size={50}
          />
        )}
        right={() => (
          <View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginRight: 12,
              }}
            >
              {[...Array(5)].map((_, i) => (
                <Icon
                  key={i}
                  name={i < rating ? 'star' : 'star-outline'}
                  size={20}
                  color={i < rating ? '#FFD700' : '#ccc'}
                />
              ))}
            </View>
            {rating < 1 && (
              <Text style={{ marginLeft: 6, color: '#999' }}>
                Not yet rated
              </Text>
            )}
          </View>
        )}
      />
      <View style={{ marginLeft: '13%' }}>
        <Card.Content>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 6,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <Icon name="map-marker" size={16} color="#000000" />
              <Text style={{ color: '#000000', marginLeft: 4 }}>
                {item?.business?.name}
              </Text>
            </View>
            <Text
              style={{
                color: item.is_accepted ? 'green' : 'orange',
                marginLeft: 4,
              }}
            >
              {item.is_accepted ? 'Accepted' : 'Pending'}
            </Text>
          </View>
          <Text numberOfLines={1} ellipsizeMode="tail">
            {item?.response}
          </Text>
        </Card.Content>
        <View
          style={{
            marginTop: 10,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingRight: 20,
          }}
        >
          <View style={{ maxWidth: '50%' }}>
            <Button
              mode="contained"
              style={{
                // backgroundColor: 'white',
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 10,
              }}
              labelStyle={{ color: theme.colors.background, fontWeight: '900' }}
              onPress={() => navigation?.navigate('ResponseDetails', { item })}
            >
              View Details
            </Button>
          </View>
          {item?.sp_budget && (
            <Text
              style={{
                color: '#000000',
                fontWeight: 'bold',
                fontSize: scale(15),
                marginLeft: 30,
              }}
            >
              ₦{Number(item?.sp_budget).toLocaleString()}
            </Text>
          )}
        </View>
      </View>
    </Card>
  );
};

export default ResponseCard;
