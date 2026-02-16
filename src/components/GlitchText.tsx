import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withRepeat, 
  withSequence, 
  withTiming,
  interpolateColor
} from 'react-native-reanimated';
import { FONTS } from '../constants/theme';

interface GlitchTextProps {
  text: string;
  style?: any;
}

export const GlitchText: React.FC<GlitchTextProps> = ({ text, style }) => {
  const offset = useSharedValue(0);
  const colorProgress = useSharedValue(0);

  useEffect(() => {
    offset.value = withRepeat(
      withSequence(
        withTiming(2, { duration: 50 }),
        withTiming(-2, { duration: 50 }),
        withTiming(0, { duration: 50 }),
        withTiming(0, { duration: 2000 })
      ),
      -1,
      true
    );

    colorProgress.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 100 }),
        withTiming(0, { duration: 100 }),
        withTiming(0.5, { duration: 100 }),
        withTiming(0, { duration: 2000 })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
    textShadowColor: interpolateColor(
      colorProgress.value,
      [0, 0.5, 1],
      ['#ff00ff', '#00ffff', '#ff00ff']
    ),
    textShadowRadius: 2,
    textShadowOffset: { width: offset.value, height: 0 },
  }));

  return (
    <Animated.Text style={[styles.text, animatedStyle, style]}>
      {text}
    </Animated.Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: FONTS.bold,
    fontSize: 24,
    color: '#ecfeff',
  },
});