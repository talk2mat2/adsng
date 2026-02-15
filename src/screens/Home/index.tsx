import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, ScrollView, Keyboard, Text } from 'react-native';
import { useTheme } from 'react-native-paper';
import {
  NavigationProp,
  ParamListBase,
  useFocusEffect,
} from '@react-navigation/native';
import * as Animatable from 'react-native-animatable';
import { ScaledSheet } from 'react-native-size-matters';
import CustomHeader from '../../components/customeHeader';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { Category } from '../../services';
import { useAnimatedModal } from '../../hooks/useModals';

interface Props {
  navigation: NavigationProp<ParamListBase>;
}

const Home: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();

  useFocusEffect(
    React.useCallback(() => {
      const timeout = setTimeout(() => {
        Keyboard.dismiss();
      }, 100);

      return () => clearTimeout(timeout);
    }, []),
  );

  const { data } = useCurrentUser();

  const { openModal, closeModal, ModalWrapper } = useAnimatedModal();
  const [focused, setFocused] = useState<Category | undefined>(undefined);
  const cardRef3 = useRef<any>(null);

  useFocusEffect(
    useCallback(() => {
      const timer = setTimeout(() => {
        cardRef3.current?.fadeInUp(150);
      }, 0);

      return () => clearTimeout(timer);
    }, []),
  );

  const handleDetail = (item: Category) => {
    openModal();
    setFocused(item);
  };

  return (
    <>
      <View
        style={[styles.container, { backgroundColor: theme.colors.background }]}
      >
        <CustomHeader
          navigation={navigation}
          showIcon
          showNav={false}
          subTitle={`Hi ${data?.first_name ?? ''}`}
          title=""
        />
        <Animatable.View ref={cardRef3} style={{ flex: 1 }}>
          <Text>hello</Text>
        </Animatable.View>
      </View>
    </>
  );
};

const styles = ScaledSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: '4%',
    paddingBottom: 50,
  },
});

export default Home;
