import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { colors } from '@/theme/colors';

interface Props {
  progress: any;
  size?: number;
  color?: string;
}

export function ZenCircle({ progress, size = 200, color = colors.accent.primary }: Props) {
  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(progress.value, [0, 1], [1, 1.1], Extrapolate.CLAMP);
    const opacity = interpolate(
      progress.value,
      [0, 0.5, 1],
      [0.4, 0.7, 1],
      Extrapolate.CLAMP
    );

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.circle,
          { width: size, height: size, borderColor: color },
          animatedStyle,
        ]}>
        <View
          style={[
            styles.innerCircle,
            {
              width: size * 0.6,
              height: size * 0.6,
              backgroundColor: color,
            },
          ]}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    borderWidth: 2,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    borderRadius: 999,
    opacity: 0.3,
  },
});
