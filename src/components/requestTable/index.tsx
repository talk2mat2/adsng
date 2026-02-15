import * as React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { DataTable, Text, Chip, IconButton } from 'react-native-paper';
import { scale } from 'react-native-size-matters';
import { QuoteRequestsResponse } from '../../interfaces/quoteResponse';
import { useDeleteQuoteRequest } from '../../services';
import Spinner from '../spinner';
import { theme as themeColor } from '../../theme';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import { Menu, MenuItem } from 'react-native-material-menu'; // <-- use this

const getStatusChip = (status: string) => {
  const isCompleted = status.toLowerCase() === 'completed';
  return (
    <Chip
      style={[
        styles.chipBase,
        { backgroundColor: status === 'pending' ? '#FC8102' : 'green' },
      ]}
      textStyle={styles.chipText}
      compact
    >
      {status}
    </Chip>
  );
};

const RequestTable = ({
  isPreview = false,
  response,
  onDelete,
  showHeader = true,
}: {
  isPreview?: boolean;
  showHeader?: boolean;
  response?: QuoteRequestsResponse;
  onDelete?: () => void;
}) => {
  const { mutate: deleteQuoteRequest, isPending } = useDeleteQuoteRequest(
    onDelete ? onDelete : () => void 0,
  );

  const quoteData = response?.data?.quote_requests?.data ?? [];
  const data = isPreview ? quoteData.slice(0, 10) : quoteData;
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  // Track menu refs per row
  const menuRefs = React.useRef<{ [key: number]: any }>({});

  const setMenuRef = (id: number, ref: any) => {
    menuRefs.current[id] = ref;
  };

  const hideMenu = (id: number) => {
    menuRefs.current[id]?.hide();
  };

  const showMenu = (id: number) => {
    menuRefs.current[id]?.show();
  };

  return (
    <>
      <View style={styles.container}>
        {showHeader && (
          <Text style={styles.title}>My Latest Quote Request</Text>
        )}
        <DataTable style={{ marginTop: scale(20) }}>
          <DataTable.Header>
            <DataTable.Title style={[styles.centerCell, { flex: 1.3 }]}>
              <Text style={styles.headerText}>Request From</Text>
            </DataTable.Title>

            <DataTable.Title style={[styles.centerCell, { flex: 1.5 }]}>
              <Text style={styles.headerText}>Status</Text>
            </DataTable.Title>

            <DataTable.Title style={[styles.centerCell, { flex: 0.7 }]}>
              <Text style={styles.headerText}>Expertise</Text>
            </DataTable.Title>

            <DataTable.Title style={[styles.centerCell, { flex: 0.3 }]}>
              <View />
            </DataTable.Title>
          </DataTable.Header>

          {data
            ?.slice()
            .reverse()
            .map((item, index) => (
              <TouchableOpacity
                key={item.id}
                onPress={() =>
                  navigation?.navigate('MyRequestDetails', { item })
                }
              >
                <DataTable.Row
                  key={item.id}
                  style={{
                    backgroundColor: index % 2 === 0 ? '#F6F6F6' : '#FFFFFF',
                    height: scale(52),
                  }}
                  onPress={() =>
                    navigation.navigate('MyRequestDetails', { item })
                  }
                >
                  <DataTable.Cell style={[styles.centerCell, { flex: 1.3 }]}>
                    <Text style={styles.cellText}>
                      {item.user?.first_name} {item.user?.last_name}
                    </Text>
                  </DataTable.Cell>

                  <DataTable.Cell style={[styles.centerCell, { flex: 1.5 }]}>
                    {getStatusChip(item.status)}
                  </DataTable.Cell>

                  <DataTable.Cell style={[styles.centerCell, { flex: 0.7 }]}>
                    <Text
                      style={styles.cellText}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      {item.expertise}
                    </Text>
                  </DataTable.Cell>

                  <DataTable.Cell style={[styles.centerCell, { flex: 0.3 }]}>
                    <Menu
                      ref={ref => setMenuRef(item.id, ref)}
                      onRequestClose={() => hideMenu(item.id)}
                      anchor={
                        <IconButton
                          icon="dots-vertical"
                          size={18}
                          onPress={e => {
                            e.stopPropagation(); // important to prevent row onPress
                            showMenu(item.id);
                          }}
                        />
                      }
                    >
                      <MenuItem
                        onPress={() => {
                          hideMenu(item.id);
                          deleteQuoteRequest(item.id);
                        }}
                      >
                        Delete
                      </MenuItem>
                      <MenuItem
                        onPress={() => {
                          hideMenu(item.id);
                          navigation.navigate('MyRequestDetails', { item });
                        }}
                      >
                        View
                      </MenuItem>
                    </Menu>
                  </DataTable.Cell>
                </DataTable.Row>
              </TouchableOpacity>
            ))}

          {data.length === 0 && (
            <DataTable.Row>
              <DataTable.Cell>
                <Text style={{ color: '#888', textAlign: 'center' }}>
                  No requests found
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
          )}
        </DataTable>
      </View>

      {isPending && (
        <View style={styles.spinnerOverlay}>
          <Spinner />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#fff',
    flex: 1,
  },
  title: {
    fontSize: scale(14),
    fontWeight: '700',
    color: themeColor.colors.darkText,
    textAlign: 'left',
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
  headerText: {
    fontWeight: 'bold',
    color: '#555',
    fontSize: scale(11),
  },
  centerCell: {
    alignItems: 'center',
  },
  cellText: {
    fontSize: scale(11),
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

export default RequestTable;
