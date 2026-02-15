import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  useNavigation,
  NavigationProp,
  ParamListBase,
} from '@react-navigation/native';
import { theme as themeColor } from '../../theme';
import CustomHeader from '../customeHeader';

const { height } = Dimensions.get('window');

const SignupScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <CustomHeader
        navigation={navigation}
        showIcon={false}
        showNav={true}
        showAvata={false}
        title=""
      />
      <View style={styles.centerContent}>
        <View style={styles.bgImage}>
          <Image
            source={require('../../../assets/cuate.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Let’s Set You Up</Text>

        <Text style={styles.text}>
          Create an account to start requesting or responding to jobs
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('JoinHome')}
        >
          <Text style={styles.buttonText}>Become a Vendor</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            {
              marginTop: 10,
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.primary,
              borderWidth: 1,
            },
          ]}
          onPress={() => navigation.navigate('Signup')}
        >
          <Text style={[styles.customerText, { color: theme.colors.primary }]}>
            In Need of a Service
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  centerContent: {
    marginTop: '18%',
    alignItems: 'center',
  },
  bgImage: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: themeColor.colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 35,
  },
  logo: {
    width: 180,
    height: 180,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginBottom: height * 0.05,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
  },
  button: {
    backgroundColor: themeColor.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    minWidth: '85%',
    alignItems: 'center',
    height: 48,
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  customerText: {
    fontWeight: 'bold',
  },
});
