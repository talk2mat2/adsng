import React, { useRef } from 'react';
import { DataTable, Chip, IconButton, Text } from 'react-native-paper';
import { Menu, MenuItem } from 'react-native-material-menu';
import { scale } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';

interface RequestRowProps {
  item: any;
  index: number;
  navigation: any;
  deleteQuoteRequest: (id: number) => void;
}

const RequestRow: React.FC<RequestRowProps> = ({
  item,
  index,
  navigation,
  deleteQuoteRequest,
}) => {
  const menuRef = useRef<any>(null);

  const getStatusChip = (status: string) => (
    <Chip
      style={{
        borderRadius: 10,
        backgroundColor: status === 'pending' ? '#FC8102' : 'green',
      }}
      textStyle={{
        fontSize: scale(10),
        color: '#fff',
        lineHeight: scale(13),
      }}
      compact
    >
      {status}
    </Chip>
  );

  return (
    <DataTable.Row
      style={{
        backgroundColor: index % 2 === 0 ? '#F6F6F6' : '#FFFFFF',
        height: scale(52),
      }}
    >
      <DataTable.Cell style={{ alignItems: 'center', flex: 1.3 }}>
        <Text style={{ fontSize: scale(11), color: '#333' }}>
          {item.user?.first_name} {item.user?.last_name}
        </Text>
      </DataTable.Cell>

      <DataTable.Cell style={{ alignItems: 'center', flex: 1.5 }}>
        {getStatusChip(item.status)}
      </DataTable.Cell>

      <DataTable.Cell style={{ alignItems: 'center', flex: 0.7 }}>
        <Text style={{ fontSize: scale(11), color: '#333' }}>{item.expertise}</Text>
      </DataTable.Cell>

      <DataTable.Cell style={{ alignItems: 'center', flex: 0.3 }}>
        <Menu
          ref={menuRef}
          onRequestClose={() => menuRef.current?.hide()}
          anchor={
            <IconButton
              icon="dots-vertical"
              size={18}
              onPress={() => menuRef.current?.show()}
            />
          }
        >
          <MenuItem
            onPress={() => {
              menuRef.current?.hide();
              deleteQuoteRequest(item.id);
            }}
          >
            Delete
          </MenuItem>
          <MenuItem
            onPress={() => {
              menuRef.current?.hide();
              navigation.navigate('MyRequestDetails', { item });
            }}
          >
            View
          </MenuItem>
        </Menu>
      </DataTable.Cell>
    </DataTable.Row>
  );
};

export default RequestRow;
