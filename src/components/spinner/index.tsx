import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Easing, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';

interface OppositeDirectionSpinnerProps {
  size?: number;
  outerColor?: string;
  innerColor?: string;
  thickness?: number;
  innerScale?: number;
  duration?: number;
  style?: ViewStyle;
}

/**
 * OppositeDirectionSpinner
 *
 * A dual rotating spinner with opposite directions.
 */
export default function Spinner({
  size = 48,
  outerColor,
  innerColor,
  thickness = 4,
  innerScale = 0.6,
  duration = 1000,
  style,
}: OppositeDirectionSpinnerProps) {
  const theme = useTheme();
  const outerCol = outerColor || theme.colors.primary;
  const innerCol = innerColor || theme.colors.secondary || theme.colors.primary;

  const outerSpin = useRef(new Animated.Value(0)).current;
  const innerSpin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const outerAnim = Animated.loop(
      Animated.timing(outerSpin, {
        toValue: 1,
        duration,
        useNativeDriver: true,
        easing: Easing.linear,
      })
    );

    const innerAnim = Animated.loop(
      Animated.timing(innerSpin, {
        toValue: 1,
        duration,
        useNativeDriver: true,
        easing: Easing.linear,
      })
    );

    outerAnim.start();
    innerAnim.start();

    return () => {
      outerAnim.stop();
      innerAnim.stop();
    };
  }, [outerSpin, innerSpin, duration]);

  const outerRotate = outerSpin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const innerRotate = innerSpin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '-360deg'], // opposite direction
  });

  const innerSize = Math.round(size * innerScale);

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Animated.View
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: thickness,
            borderTopColor: outerCol,
            borderRightColor: outerCol,
            borderBottomColor: outerCol,
            borderLeftColor: 'transparent',
            transform: [{ rotate: outerRotate }],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.innerContainer,
          {
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
            transform: [{ rotate: innerRotate }],
          },
        ]}
        pointerEvents="none"
      >
        <View
          style={{
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
            borderWidth: Math.max(1, Math.round(thickness * 0.9)),
            borderTopColor: innerCol,
            borderRightColor: innerCol,
            borderBottomColor: innerCol,
            borderLeftColor: 'transparent',
          }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  ring: {
    position: 'absolute',
  },
  innerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
