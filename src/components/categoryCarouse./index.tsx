import React, { JSX, useEffect, useMemo, useRef, useState } from 'react';
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { CategoryCard } from '../../components/quicklinksItems';
import { Category } from '../../services';

type Props = {
  categories: Category[];
  itemsPerPage?: number;
  autoSlideInterval?: number;
  onSelect: (item: Category) => void;
};

const CategoryCarousel = React.memo(
  ({
    categories,
    itemsPerPage = 5,
    autoSlideInterval = 5000,
    onSelect = () => {},
  }: Props) => {
    const scrollRef = useRef<ScrollView>(null);
    const screenWidth = Dimensions.get('window').width;
    const [pageIndex, setPageIndex] = useState(1);

    // Only compute once when categories change
    const loopingPages = useMemo(() => {
      if (!categories || categories.length === 0) return [];

      const cards = categories.map((cat,index) => (
        <TouchableOpacity key={index} onPress={() => onSelect(cat)}>
          <CategoryCard key={cat.id} icon={cat.icon} name={cat.name} />
        </TouchableOpacity>
      ));

      const pages: JSX.Element[][] = [];
      for (let i = 0; i < cards.length; i += itemsPerPage) {
        pages.push(cards.slice(i, i + itemsPerPage));
      }

      if (pages.length === 0) return [];
      return [pages[pages.length - 1], ...pages, pages[0]];
    }, [categories, itemsPerPage]);

    // Initialize position once
    useEffect(() => {
      if (loopingPages.length > 0) {
        scrollRef.current?.scrollTo({ x: screenWidth, animated: false });
      }
    }, [loopingPages, screenWidth]);

    // Handle looping manually
    const handleMomentumScrollEnd = (
      e: NativeSyntheticEvent<NativeScrollEvent>,
    ) => {
      const offsetX = e.nativeEvent.contentOffset.x;
      const current = Math.round(offsetX / screenWidth);

      if (current === loopingPages.length - 1) {
        scrollRef.current?.scrollTo({ x: screenWidth, animated: false });
        setPageIndex(1);
      } else if (current === 0) {
        scrollRef.current?.scrollTo({
          x: (loopingPages.length - 2) * screenWidth,
          animated: false,
        });
        setPageIndex(loopingPages.length - 2);
      } else {
        setPageIndex(current);
      }
    };

    // Auto-slide with ref (no re-renders)
    useEffect(() => {
      if (loopingPages.length === 0) return;
      const interval = setInterval(() => {
        scrollRef.current?.scrollTo({
          x: (pageIndex + 1) * screenWidth,
          animated: true,
        });
        setPageIndex(prev => prev + 1);
      }, autoSlideInterval);

      return () => clearInterval(interval);
    }, [loopingPages, screenWidth, pageIndex]);

    return (
      <View style={{ minHeight: 110,maxHeight:130 }}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          scrollEventThrottle={16}
        >
          {loopingPages.map((page, idx) => (
            <View
              key={idx}
              style={{
                width: screenWidth,
                flexDirection: 'row',
                flexWrap: 'wrap',
                marginTop: 10,
                justifyContent: 'space-between',
              }}
            >
              {page}
            </View>
          ))}
        </ScrollView>
      </View>
    );
  },
);

export default CategoryCarousel;
