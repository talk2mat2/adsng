import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';

type StepperProps = {
  steps: number;        
  currentStep: number;  
};

const Stepper = ({ steps, currentStep }: StepperProps) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      {Array.from({ length: steps }, (_, i) => {
        const step = i + 1;
        const isActive = step <= currentStep;

        return (
          <React.Fragment key={step}>
            {/* Circle */}
            <View
              style={[
                styles.circle,
                {
                  backgroundColor: isActive
                    ? "#F08D38"
                    : theme.colors.surfaceDisabled,
                },
              ]}
            >
              <Text
                style={{
                  color: isActive ? theme.colors.onPrimary : theme.colors.onSurface,
                  fontWeight: 'bold',
                }}
              >
                {step}
              </Text>
            </View>

            {/* Line (don’t render after last circle) */}
            {step < steps && (
              <View
                style={[
                  styles.line,
                  {
                    backgroundColor: step < currentStep
                      ? "#F08D38"
                      : theme.colors.surfaceDisabled,
                  },
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  line: {
    height: 4,
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 2,
  },
});

export default Stepper;
