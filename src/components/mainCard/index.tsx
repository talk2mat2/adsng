import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { theme as themeColor } from '../../theme';
import { Text, useTheme } from 'react-native-paper';
import { scale } from 'react-native-size-matters';
import Buttons from '../buttons';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import { ActiveSubscription } from '../../interfaces/activeSub';
import moment from 'moment';
import { useUserGetSubType } from '../../services';
``;
const MainCard = ({}: // ActiveSubscription,
// loading,
{
  // ActiveSubscription?: ActiveSubscription;
  // loading: boolean;
}) => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const { data: subType, isLoading: loading, error } = useUserGetSubType();
  const theme = useTheme();
  const ActiveSubscription = subType?.data?.active_subscription;
  // console.log((error as any)?.response?.data);
  // console.log(subType?.data?.active_subscription);
  return (
    <View
      style={{
        ...styles.container,
        backgroundColor: themeColor.colors.darkBlue,
      }}
    >
      <Text style={[styles.title, { color: theme.colors.background }]}>
        Current subscription{'\n'}plans
      </Text>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 5,
          alignItems: 'center',
          paddingRight: '7%',
          gap: 10,
        }}
      >
        <Text
          style={[
            styles.title,
            {
              color: theme.colors.background,
              fontSize: scale(20),
              maxWidth: '70%',
              flexWrap: 'wrap',
            },
          ]}
        >
          {loading ? (
            <ActivityIndicator
              size={20}
              color={themeColor?.colors?.background}
            />
          ) : (error as any)?.response?.data ? (
            'Not Subscribed'
          ) : (
            ActiveSubscription?.quote_request_subscription_plan?.name
          )}
        </Text>
        <View style={{ maxWidth: 127 }}>
          <Buttons
            onPress={() => {
              navigation.navigate('Plans');
            }}
            buttonStyle={{
              paddingHorizontal: 8,
              backgroundColor: '#F27C28',
              height: 40,
            }}
            title={'Upgrade plans'}
          />
        </View>
      </View>
      <View style={{ maxWidth: '50%', marginTop: 10 }}>
        <Text
          style={[styles.subtitle, { color: themeColor.colors.lightGray }]}
          numberOfLines={3} // Limit description to 2 lines
          ellipsizeMode="tail" // Add ... at the end
        >
          {(error as any)?.response?.data
            ? (error as any)?.response?.data?.message
            : ActiveSubscription?.quote_request_subscription_plan?.description}
        </Text>

        {ActiveSubscription && !ActiveSubscription?.is_expired && (
          <Text
            style={{
              ...styles.date,
              color: theme.colors.background,
              fontWeight: '600',
              marginTop: 2,
              fontSize: scale(11),
            }}
          >
            till{' '}
            {moment(
              ActiveSubscription?.expired_at,
              'YYYY-MM-DD HH:mm:ss',
            ).format('DD MMM YYYY, h:mm A')}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: 192,
    maxHeight: 220,
    width: '100%',
    borderRadius: 15,
    padding: 20,
    overflow: 'scroll',
    paddingBottom: 20,
  },
  date: {},
  title: {
    fontSize: scale(16),
    fontWeight: 600,
  },
  subtitle: {
    fontSize: scale(10),
    fontWeight: 400,
  },
});
export default MainCard;
