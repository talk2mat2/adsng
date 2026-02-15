import { StyleSheet, View } from 'react-native';
import { theme as themeColor } from '../../theme';
import { scale } from 'react-native-size-matters';
import Spinner from '../spinner';
import { Text } from 'react-native-paper';
const LoadingScreen = ({ title = '' }: { title?: string }) => {
  return (
    <View style={styles.container}>
      <Spinner />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: scale(16),
    backgroundColor: '#fff',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    borderColor: '#ccc',
    borderWidth: 1,
  },

  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 45,
    height: 45,
  },
  title: {
    fontSize: scale(13),
    fontWeight: '800',
    marginTop:20,
    marginLeft: '4%',
    color: themeColor.colors.darkText,
  },
});
export default LoadingScreen;
