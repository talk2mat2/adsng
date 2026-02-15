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
        <Text style={{ fontSize: scale(11), color: '#333' }}>
          {item.expertise}
        </Text>
      </DataTable.Cell>

      <DataTable.Cell style={{ alignItems: 'center', flex: 0.7 }}>
        <Text style={{ fontSize: scale(11), color: '#333' }}>
          {item.expertise}
        </Text>
      </DataTable.Cell>

      <DataTable.Cell style={{ alignItems: 'center', flex: 0.3 }}>
        <Text style={{ fontSize: scale(11), color: '#333' }}>
          {item.expertise}
        </Text>
      </DataTable.Cell>
      <DataTable.Cell style={{ alignItems: 'center', flex: 0.3 }}>
        <Text style={{ fontSize: scale(11), color: '#333' }}>
          {item.expertise}
        </Text>
      </DataTable.Cell>
    </DataTable.Row>
  );
};

export default RequestRow;
