import React, { useState } from 'react';
import {
  Dimensions,
  ScrollView,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';
import { ScaledSheet, scale } from 'react-native-size-matters';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { theme as themeColor } from '../../theme';
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import CustomHeader from '../../components/customeHeader';
import { Chip, Text, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Category,
  useGetSubCategories,
  useGetSubCategories2,
} from '../../services';
import Spinner from '../spinner';
import FastImage from 'react-native-fast-image';

interface Props {
  navigation: NavigationProp<ParamListBase>;
  goBack: () => void;
  focused?: Category;
}

const { height } = Dimensions.get('window');

const CategoryDetail: React.FC<Props> = ({ navigation, goBack, focused }) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const [loading, setLoading] = useState(true);
  const [imgLoading, setImgLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  // const { data: subCategories, isFetching: subLoading } = useGetSubCategories(
  //   focused?.id,
  // );
  const { data: subCategories2, isFetching: subLoading2 } =
    useGetSubCategories2(focused?.id);

  const imageSource =
    imageError || !focused?.featured_image
      ? require('../../../assets/no.jpg')
      : { uri: focused?.featured_image };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          paddingTop: insets.top + 30,
        },
      ]}
    >
      <CustomHeader
        onPress={goBack}
        navigation={navigation}
        showIcon
        showNav
        title={focused?.name || 'Detail'}
      />

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* Image with shimmer skeleton */}
        <View style={styles.imageWrapper}>
          {loading && (
            <View style={{ width: '100%' }}>
              <SkeletonPlaceholder
                borderRadius={10}
                backgroundColor="#E1E9EE"
                highlightColor="#F2F8FC"
              >
                <View style={styles.img} />
              </SkeletonPlaceholder>
            </View>
          )}

          <FastImage
            style={[
              styles.img,
              loading && { opacity: 0 },
              loading && { position: 'absolute' },
            ]}
            source={imageSource}
            onError={() => setImageError(true)}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => setLoading(false)}
            resizeMode="cover"
          />
        </View>

        <View style={{ marginTop: 20 }}>
          <Text style={styles.title}>Description</Text>
        </View>
        <Text style={styles.text}>
          {focused?.description || 'No description available'}
        </Text>

        <View style={{ flex: 1, marginTop: 20 }}>
          {subLoading2 && (
            <View style={{ alignItems: 'center', marginTop: 20 }}>
              <Spinner />
            </View>
          )}

          {subCategories2 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.title}>Select option</Text>
            </View>
          )}

          <View style={styles.wrap}>
            {!subLoading2 &&
              subCategories2?.data.category.sub_categories?.map(
                (item: any, index: number) => (
                  <TouchableOpacity
                    onPress={() => {
                      goBack();
                      navigation.navigate('Request', {
                        subCat: item.id,
                        subCatName: item.name,
                      });
                    }}
                    key={index}
                  >
                    <Chip
                      style={styles.chip}
                      textStyle={styles.textTags}
                      disabled
                    >
                      {item.name}
                    </Chip>
                  </TouchableOpacity>
                ),
              )}

            {!subLoading2 && !subCategories2 && (
              <View
                style={{ flex: 1, marginTop: '30%', justifyContent: 'center' }}
              >
                <Text style={styles.text}>No sub-categories available</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = ScaledSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    height: height,
  },
  imageWrapper: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginTop: 6,
  },
  img: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    resizeMode: 'cover',
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    marginBottom: 100,
    minHeight: '300@s',
  },
  chip: {
    margin: 4,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#676464ff',
    borderRadius: 16,
    elevation: 0,
  },
  title: {
    fontSize: scale(14),
    fontWeight: '800',
    marginBottom: 8,
    color: themeColor.colors.darkText,
  },
  text: {
    fontSize: scale(15),
    fontWeight: '400',
  },
  textTags: {
    fontSize: scale(12),
    fontWeight: '700',
    color: themeColor.colors.darkText,
  },
});

export default CategoryDetail;
