import * as React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  Animated,
  StatusBar,
  FlatList,
} from 'react-native';
import { DataTable, Text, Chip, IconButton, Divider } from 'react-native-paper';
import { scale } from 'react-native-size-matters';
// import { TabView, SceneMap } from 'react-native-tab-view';
import { QuoteRequestsResponse } from '../../interfaces/quoteResponse';
import {
  useDeleteQuoteRequest,
  useGetmYCommisions,
  useGetmYReferal,
  useGetmYTransfer,
} from '../../services';
import Spinner from '../spinner';
import { theme as themeColor } from '../../theme';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import { Menu, MenuItem } from 'react-native-material-menu'; // <-- use this
import moment from 'moment';
import { ReferralCommissionItem } from '../../interfaces/commision';
import renderReferItem from './renderReferItem';
import RenderReferItem from './renderReferItem';
import { COMMISSION_MOCK_DATA, mockDataRefer } from './mock';
import CommissionItem from './commissionItem ';
import { CustomTabView } from '../CustomeTabs';
import TransferItem from './transferItem ';

const ReferTable = ({ isPreview = false }: { isPreview?: boolean }) => {
  const { data: myReferrals } = useGetmYReferal();
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);
  const { data: myCommisions } = useGetmYCommisions();
  const { data: myTransfers } = useGetmYTransfer();
  const [focused, setFocused] = React.useState<number | null>(1);
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  const referralData = myReferrals?.data?.data ?? [];
  const commisions = myCommisions?.data?.referral_commissions?.data ?? [];
  const transfers = myTransfers?.data?.data ?? [];

  // const data = isPreview ? referralData.slice(0, 10) : referralData;
  const data = referralData;
  const dataCommisions = commisions;
  console.log(commisions, 'commisionscommisionscommisions');
  const ReferTwo = () =>
    data.length === 0 ? (
      <>
        <DataTable.Row>
          <DataTable.Cell>
            <Text
              style={{
                color: '#6A7282',
                textAlign: 'center',
                width: '100%',
                paddingRight: 20,
              }}
            >
              No referrals yet
            </Text>
          </DataTable.Cell>
        </DataTable.Row>
        <DataTable.Row>
          <DataTable.Cell
            style={{
              alignItems: 'center',
              width: '100%',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#6A7282', textAlign: 'center' }}>
              Share your referral link to start earning!
            </Text>
          </DataTable.Cell>
        </DataTable.Row>
      </>
    ) : (
      <View style={{ flex: 1, width: '100%', paddingRight: 20 }}>
        <FlatList
          data={data || []}
          // scrollEnabled={false}
          keyExtractor={item => item.id.toString()}
          renderItem={items => <RenderReferItem item={items.item} />}
          onEndReachedThreshold={0.5}
          ItemSeparatorComponent={() => <Divider />}
        />
      </View>
    );
  const CommisionTwo = () =>
    commisions.length === 0 ? (
      <>
        <DataTable.Row>
          <DataTable.Cell>
            <Text
              style={{
                color: '#6A7282',
                textAlign: 'center',
                width: '100%',
              }}
            >
              No commission records yet
            </Text>
          </DataTable.Cell>
        </DataTable.Row>
        <DataTable.Row>
          <DataTable.Cell
            style={{
              alignItems: 'center',
              width: '100%',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#6A7282', textAlign: 'center' }}>
              Share your referral link to start earning!
            </Text>
          </DataTable.Cell>
        </DataTable.Row>
      </>
    ) : (
      <View style={{ width: '100%', paddingRight: scale(20) }}>
        <FlatList
          data={commisions || []}
          keyExtractor={item => item.id.toString()}
          renderItem={items => <CommissionItem item={items.item} />}
          onEndReachedThreshold={0.5}
          ItemSeparatorComponent={() => <Divider />}
        />

        {/* {COMMISSION_MOCK_DATA?.map(items => (
          <CommissionItem item={items} />
        ))} */}
      </View>
    );
  const TransferHistory = () =>
    transfers.length === 0 ? (
      <>
        <DataTable.Row>
          <DataTable.Cell>
            <Text
              style={{
                color: '#6A7282',
                textAlign: 'center',
                width: '100%',
              }}
            >
              No Transfer yet
            </Text>
          </DataTable.Cell>
        </DataTable.Row>
        <DataTable.Row>
          <DataTable.Cell
            style={{
              alignItems: 'center',
              width: '100%',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#6A7282', textAlign: 'center' }}>
              No transfer history available.
            </Text>
          </DataTable.Cell>
        </DataTable.Row>
      </>
    ) : (
      <View style={{ width: '100%', paddingRight: scale(20) }}>
        <FlatList
          data={transfers || []}
          keyExtractor={item => item.id.toString()}
          renderItem={items => <TransferItem item={items.item} />}
          onEndReachedThreshold={0.5}
          ItemSeparatorComponent={() => <Divider />}
        />

        {/* {COMMISSION_MOCK_DATA?.map(items => (
          <CommissionItem item={items} />
        ))} */}
      </View>
    );
  // const Commisions = () => (
  //   <DataTable style={{ marginTop: scale(20), paddingBottom: 30 }}>
  //     {/* Header Row */}
  //     <View style={styles.headerRow}>
  //       <View style={[styles.centerCell, { flex: 0.7 }]}>
  //         <Text style={styles.headerText}>Referred Person</Text>
  //       </View>
  //       <View style={[styles.centerCell, { flex: 0.7 }]}>
  //         <Text style={styles.headerText}>Plan Paid For</Text>
  //       </View>
  //       {/* <View style={[styles.centerCell, { flex: 0.7 }]}>
  //         <Text style={styles.headerText}>Referral Type</Text>
  //       </View> */}
  //       <View style={[styles.centerCell, { flex: 0.7 }]}>
  //         <Text style={styles.headerText}>Commission Rate</Text>
  //       </View>
  //       <View style={[styles.centerCell, { flex: 0.7 }]}>
  //         <Text style={styles.headerText}>Expected Reward</Text>
  //       </View>
  //       <View style={[styles.centerCell, { flex: 0.7 }]}>
  //         <Text style={styles.headerText}>Status</Text>
  //       </View>
  //       <View style={[styles.centerCell, { flex: 0.7 }]}>
  //         <Text style={styles.headerText}>Date</Text>
  //       </View>
  //     </View>

  //     {/* Body Rows */}
  //     {dataCommisions.length > 0 &&
  //       dataCommisions.map((item: ReferralCommissionItem, index: number) => (
  //         <DataTable.Row
  //           key={item.id}
  //           style={{
  //             backgroundColor: index % 2 === 0 ? '#F6F6F6' : '#FFFFFF',
  //             height: scale(52),
  //           }}
  //         >
  //           {/* Name */}
  //           <DataTable.Cell
  //             style={[styles.centerCell, { flex: 0.7, paddingHorizontal: 4 }]}
  //           >
  //             {/* <Text style={styles.cellText}>{item.referred_id}</Text> */}
  //             <Text style={styles.cellText}>-</Text>
  //           </DataTable.Cell>

  //           {/* Email */}
  //           <DataTable.Cell style={[styles.centerCell, { flex: 0.7 }]}>
  //             <Text style={styles.cellText}>{item?.original_amount}</Text>
  //           </DataTable.Cell>

  //           {/* Reward (You can adjust this based on API fields) */}
  //           {/* <DataTable.Cell
  //             style={[styles.centerCell, { flex: 0.7, paddingHorizontal: 4 }]}
  //           >
  //             <Text style={styles.cellText}>
  //               ₦{item.active_advert_rewards + item.active_promotional_rewards}
  //             </Text>
  //           </DataTable.Cell> */}

  //           <DataTable.Cell
  //             style={[styles.centerCell, { flex: 0.7, paddingHorizontal: 4 }]}
  //           >
  //             <Text style={styles.cellText}>₦{item.commission_rate}</Text>
  //           </DataTable.Cell>

  //           <DataTable.Cell
  //             style={[styles.centerCell, { flex: 0.7, paddingHorizontal: 4 }]}
  //           >
  //             <Text style={styles.cellText}>₦{item.commission_amount}</Text>
  //           </DataTable.Cell>

  //           {/* Reward Status */}
  //           <DataTable.Cell style={[styles.centerCell, { flex: 0.7 }]}>
  //             <Text style={styles.cellText}>{item.status}</Text>
  //           </DataTable.Cell>

  //           {/* Date */}
  //           <DataTable.Cell style={[styles.centerCell, { flex: 0.7 }]}>
  //             <Text style={styles.cellText}>
  //               {moment(item.created_at).format('MMM D, YYYY')}
  //             </Text>
  //           </DataTable.Cell>
  //         </DataTable.Row>
  //       ))}
  //     {/* Empty State */}
  //     {dataCommisions.length === 0 && (
  //       <>
  //         <DataTable.Row>
  //           <DataTable.Cell>
  //             <Text
  //               style={{
  //                 color: '#6A7282',
  //                 textAlign: 'center',
  //                 width: '100%',
  //               }}
  //             >
  //               No commission records yet. Share your link to start earning
  //             </Text>
  //           </DataTable.Cell>
  //         </DataTable.Row>
  //         {/* <DataTable.Row>
  //           <DataTable.Cell>
  //             <Text style={{ color: '#6A7282', textAlign: 'center' }}>
  //               Share your referral link to start earning!
  //             </Text>
  //           </DataTable.Cell>
  //         </DataTable.Row> */}
  //       </>
  //     )}
  //   </DataTable>
  // );
  const routes = [
    { key: 'referrals', title: 'Referrals' },
    { key: 'commissions', title: 'Commissions' },
    { key: 'transferHistory', title: 'Transfer History' },
  ];

  const renderScene = (key: string) => {
    switch (key) {
      case 'referrals':
        return <ReferTwo />; // your existing component
      case 'commissions':
        return <CommisionTwo />; // your existing component
      case 'transferHistory':
        return <TransferHistory />; // your existing component
      default:
        return null;
    }
  };

  //   return (
  //     <View style={styles.tabBar}>
  //       {props.navigationState.routes.map((route: any, i: number) => {
  //         const opacity = props.position.interpolate({
  //           inputRange,
  //           outputRange: inputRange.map((inputIndex: number) =>
  //             inputIndex === i ? 1 : 0.5,
  //           ),
  //         });
  //         const isActive = index === i;
  //         return (
  //           <TouchableOpacity
  //             key={route.key}
  //             style={[
  //               styles.tabItem,
  //               {
  //                 borderBottomWidth: 3,
  //                 borderBottomColor: isActive ? '#FF7801' : 'transparent',
  //               },
  //             ]}
  //             onPress={() => setIndex(i)}
  //           >
  //             <Animated.Text
  //               style={{ opacity, fontSize: scale(14), fontFamily: 'WorkSans' }}
  //             >
  //               {route.title}
  //             </Animated.Text>
  //           </TouchableOpacity>
  //         );
  //       })}
  //     </View>
  //   );
  // };

  return (
    // <View style={{ flex: 1, minHeight: 500 }}>
    //   <TabView
    //     navigationState={{ index, routes }}
    //     renderScene={renderScene}
    //     onIndexChange={setIndex}
    //     renderTabBar={renderTabBar}
    //     initialLayout={{ width: layout.width }}
    //   />
    // </View>
    <View style={{ flex: 1, minHeight: 500 }}>
      <CustomTabView
        routes={routes}
        index={index}
        onIndexChange={setIndex}
        renderScene={renderScene}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    height: 60,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
  },
  // container: {
  //   padding: 10,
  //   borderRadius: 12,
  //   backgroundColor: '#fff',
  //   flex: 1,
  // },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    paddingVertical: 8,
  },
  title: {
    fontSize: scale(14),
    // marginBottom: 12,
    marginVertical: 5,
    textAlign: 'left',
    fontWeight: '700',
    color: themeColor.colors.darkText,
    flexShrink: 1,
  },
  spinnerOverlay: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: '100%',
    zIndex: 99,
    height: '100%',
  },
  // headerText: {
  //   fontWeight: 'bold',
  //   color: '#555',
  //   flexWrap: 'wrap',
  //   fontSize: scale(11),
  // },
  centerCell: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingTop: 10,
  },
  headerText: {
    fontWeight: 'bold',
    color: '#555',
    fontSize: scale(10),
    textAlign: 'center',
    flexWrap: 'wrap',
  },
  text: {
    fontSize: 18,
    lineHeight: 17,
    fontWeight: '400',
    color: '#717182',
  },
  cellText: {
    fontSize: scale(10),
    color: '#333',
  },
  chipBase: {
    borderRadius: 10,
  },
  chipText: {
    fontSize: scale(10),
    color: '#fff',
    lineHeight: scale(13),
  },
});

export default ReferTable;
