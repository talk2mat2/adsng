import { Dimensions, Image, StyleSheet, View } from 'react-native';
import { theme as themeColor } from '../../theme';
import { Text, useTheme } from 'react-native-paper';
import { scale, verticalScale } from 'react-native-size-matters';
import Buttons from '../buttons';

const RequestCard3 = ({
  title = '',
  value = 0,
  titleStyle,
  valueStyle,
}: {
  title?: string;
  value?: string | number;
  titleStyle?: object;
  valueStyle?: object;
}) => {
  const theme = useTheme();
  const screenWidth = Dimensions.get('screen').width;

  return (
    <View
      style={{
        ...styles.container,
        backgroundColor: themeColor.colors.background,
        borderWidth: 1,
        borderColor: themeColor.colors.lightGray2,
        elevation: 1,
        width: screenWidth * 0.44,
      }}
    >
      <View style={styles.icon}>
        <Image
          style={styles.img}
          source={require('../../../assets/checkllist.png')}
        />
      </View>

      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        style={[
          styles.title,
          {
            color: themeColor?.colors.darkText,
            fontWeight: '500',
            marginTop: scale(10),
          },
          titleStyle, // custom style applied here
        ]}
      >
        {title}
      </Text>

      <View style={{ marginTop: scale(10) }}>
        <Text
          style={[
            styles.subtitle,
            { color: themeColor.colors.dark },
            valueStyle, // custom style applied here
          ]}
        >
          {value}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 140,

    borderRadius: 15,
    padding: 20,
    overflow: 'hidden',
    justifyContent: 'space-around',
  },
  img: {
    height: scale(70),
    objectFit: 'contain',
  },
  icon: {
    height: 36,
    width: 36,
    borderColor: themeColor.colors.lightGray,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 36,
  },
  date: {},
  title: {
    fontSize: scale(13),
    fontWeight: '800',
    color: '#000000',
  },
  subtitle: {
    fontSize: scale(20),
    fontWeight: 600,
    color: '#000000',
  },
});
export default RequestCard3;
