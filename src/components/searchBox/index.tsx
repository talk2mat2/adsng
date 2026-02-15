import React, { useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  Touchable,
  TouchableWithoutFeedback,
} from 'react-native';
import { ActivityIndicator, Text, TextInput } from 'react-native-paper';
import { scale, verticalScale } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';
import SearchItem from '../../components/serachItem';
import { Category, useSearchSubCat } from '../../services';
import { SubCategory } from '../../interfaces/searchResponseSub';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';

interface Props {
  categories: Category[];
  onSelect: (item: SubCategory) => void;
}

const SearchBox: React.FC<Props> = React.memo(({ categories, onSelect }) => {
  const [searchText, setSearchText] = useState('');
  const { data, isLoading } = useSearchSubCat(searchText);
  const [filtered, setFiltered] = useState<Category[]>([]);
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  const handleChangeText = useCallback(
    (text: string) => {
      setSearchText(text);

      const search = text.trim().toLowerCase();

      if (!search) {
        setFiltered([]);
        return;
      }

      const result = categories.filter(cat =>
        [cat.name, cat.slug, cat.description].some(field =>
          field?.toLowerCase().includes(search),
        ),
      );

      setFiltered(result);
    },
    [categories],
  );

  const handleClear = useCallback(() => {
    setSearchText('');
    setFiltered([]);
  }, []);

  return (
    <TouchableWithoutFeedback
      style={{ marginVertical: 20 }}
      onPress={() => {
        navigation?.navigate('SearchPage');
      }}
    >
      <View style={{ position: 'relative', marginTop: 5 }}>
        <View style={{ flexDirection: 'row', width: '100%' }}>
          <TextInput
            disabled
            placeholder="Type in your request"
            mode="outlined"
            placeholderTextColor={themeColor.colors.subGray}
            outlineStyle={{
              height: scale(40),
              borderTopLeftRadius: 20,
              borderBottomLeftRadius: 20,
            }}
            style={{
              height: scale(40),
              elevation: 1,
              paddingVertical: 0,

              flex: 1,
              // borderColor: '#D0D5DD',
            }} // <-- FIX 1
            contentStyle={{ paddingVertical: 0 }} // <-- FIX 2
            left={<TextInput.Icon icon="magnify" />}
            right={
              searchText ? (
                <TextInput.Icon
                  color={themeColor?.colors.subGray}
                  icon="close-circle"
                  onPress={handleClear}
                  forceTextInputFocus={false}
                />
              ) : null
            }
            value={searchText}
            onChangeText={handleChangeText}
            theme={{
              colors: {
                // primary: themeColor.colors.gray,
                onSurfaceVariant: '#dfdfdf',
                // outline: themeColor.colors.gray,
                outline: '#f2f2f2', // default gray border
                primary: '#f2f2f2', // orange when focused
              },
            }}
          />
          <View
            style={{
              paddingHorizontal: 10,
              backgroundColor: '#F27C28',

              justifyContent: 'center',
              alignItems: 'center',
              height: scale(40),
              borderBottomRightRadius: 20,
              borderTopRightRadius: 20,
            }}
          >
            <Text style={[{ color: '#ffffff', fontSize: 16 }]}>Request</Text>
          </View>
        </View>
        {isLoading && (
          <View style={{ width: '100%', marginTop: 14 }}>
            <ActivityIndicator color={'#000000'} size={10} />
          </View>
        )}
        {!!data?.data?.sub_categories?.length && (
          <View
            style={{
              position: 'absolute',
              top: '100%',
              maxHeight: verticalScale(200),
              width: '100%',
              zIndex: 20,
              backgroundColor: themeColor.colors.background,
              borderRadius: 10,
              padding: 10,
            }}
          >
            <ScrollView
              style={{ maxHeight: verticalScale(200) }}
              showsVerticalScrollIndicator
            >
              {data.data.sub_categories.map(item => (
                <SearchItem onSelect={onSelect} key={item.id} item={item} />
              ))}
            </ScrollView>
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
});

export default SearchBox;
