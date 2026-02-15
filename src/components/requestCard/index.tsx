import { Image, StyleSheet, View } from 'react-native';
import { theme as themeColor } from '../../theme';
import { Text, useTheme } from 'react-native-paper';
import { scale } from 'react-native-size-matters';
import Buttons from '../buttons';
``;
const RequestCard = ({
  title = '',
  value = 0,
}: {
  title?: string;
  value?: string | number;
}) => {
  const theme = useTheme();
  return (
    <View
      style={{
        ...styles.container,
        backgroundColor: themeColor.colors.background,
        borderWidth: 1,
        borderColor: themeColor.colors.lightGray2,
        elevation: 1,
      }}
    >
      <View style={styles.icon}>
        <Image
          style={styles.img}
          source={require('../../../assets/checkllist.png')}
        />
      </View>
      <Text style={[styles.title, { color: themeColor?.colors.dark }]}>
        {title}
      </Text>

      <View style={{ maxWidth: '50%', marginTop: 10, overflow: 'scroll' }}>
        <Text style={[styles.subtitle, { color: themeColor.colors.dark }]}>
          {value}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 180,
    width: '100%',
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
    fontWeight: 500,
  },
  subtitle: {
    fontSize: scale(20),
    fontWeight: 600,
  },
});
export default RequestCard;
