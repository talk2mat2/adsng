import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
import { scale, moderateScale, verticalScale } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';
interface StepperProps {
  totalSteps: number;
  currentStep: number; // 1-based index
}

const Stepper: React.FC<StepperProps> = ({ totalSteps, currentStep }) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      {Array.from({ length: totalSteps }).map((_, index) => {
        const isActive = index < currentStep;
        return (
          <View
            key={index}
            style={[
              styles.step,
              {
                backgroundColor: isActive
                  ? theme.colors.primary
                  : themeColor.colors.lightDarkGray,// inactive/gray color
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: moderateScale(4),
    marginVertical: verticalScale(10),
    
  },
  step: {
    // width: scale(60),
    width: '49%',
    // height: verticalScale(10),
    height: verticalScale(9),
    borderRadius: moderateScale(20),
  },
});

export default Stepper;
