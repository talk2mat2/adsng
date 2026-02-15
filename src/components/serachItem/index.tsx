import { TouchableOpacity, View } from 'react-native';
import { Text, TextInput, useTheme } from 'react-native-paper';
import { scale } from 'react-native-size-matters';
import { Category } from '../../services';
import { SubCategory } from '../../interfaces/searchResponseSub';

const SearchItem = ({
  item,
  onSelect = () => {},
}: {
  item: SubCategory;
  onSelect: (item: SubCategory) => void;
}) => {
  return (
    <TouchableOpacity onPress={() => onSelect(item)}>
      <View style={{ height: 60 }}>
        <TextInput.Icon icon="magnify" />
        <Text style={{ marginLeft: 40, color: '#595959', fontSize: scale(13) }}>
          {item.name}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default SearchItem;
