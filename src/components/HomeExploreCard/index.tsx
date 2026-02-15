import { TouchableOpacity, View } from 'react-native';
import { scale, ScaledSheet } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';
import { Text, useTheme } from 'react-native-paper';
import ServiceItemCard from '../serviceItemCard';
import { Category } from '../../services';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';

interface props {
  title?: string;
  items?: Category[];
  onSelect: (item: Category) => void;
}

const HomeExploreCards = ({
  title = 'Services Near you',
  items = [],
  onSelect,
}: props) => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  // ✅ Function to get 2 random, unique categories
  const getRandomCategories = (list: Category[], count = 2) => {
    if (!list || list.length === 0) return [];
    const shuffled = [...list].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  };

  // ✅ Pick two random categories
  const randomItems = getRandomCategories(items);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('Category');
          }}
        >
          <Text style={[styles.text, { color: theme.colors.primary }]}>
            See All
          </Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          flexDirection: 'row',
          marginTop: 10,
          justifyContent: 'space-between',
        }}
      >
        {randomItems.map(cat => (
          <ServiceItemCard
            key={cat.id}
            image={cat.featured_image}
            label={cat.name}
            onPress={() => onSelect(cat)}
          />
        ))}
      </View>
    </View>
  );
};

const styles = ScaledSheet.create({
  container: {
    height: '120@s',
    backgroundColor: themeColor.colors.background,
    marginBottom: 90,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  testWrapper: {
    alignItems: 'center',
  },
  title: {
    fontSize: scale(16),
    fontWeight: '800',
    color: themeColor.colors.darkText,
  },
  subTitle: {
    fontSize: scale(24),
    fontWeight: '600',
  },
  text: {
    fontSize: scale(13),
    paddingHorizontal: 20,
    fontWeight: '600',
  },
});

export default HomeExploreCards;
