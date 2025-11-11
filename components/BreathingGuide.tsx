import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { X } from 'lucide-react-native';

interface Props {
  visible: boolean;
  onClose: () => void;
  technique?: 'box' | '478' | 'belly';
}

export function BreathingGuide({ visible, onClose, technique = 'box' }: Props) {
  const [step, setStep] = useState(0);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    if (!visible) return;

    const getSteps = () => {
      switch (technique) {
        case '478':
          return ['Inhale', 'Hold', 'Exhale'];
        case 'belly':
          return ['Breathe'];
        case 'box':
        default:
          return ['Inhale', 'Hold', 'Exhale', 'Hold'];
      }
    };

    const steps = getSteps();
    const getDuration = (s: string) => {
      if (s === 'Inhale') return 4000;
      if (s === 'Hold') return technique === '478' ? 7000 : 4000;
      if (s === 'Exhale') return technique === '478' ? 8000 : 4000;
      return 5000;
    };

    let currentStep = 0;
    const intervals: NodeJS.Timeout[] = [];

    const animate = () => {
      const duration = getDuration(steps[currentStep]);
      scale.value = withTiming(1.5, { duration });
      opacity.value = withTiming(0.8, { duration });

      intervals.push(
        setTimeout(() => {
          scale.value = withTiming(1, { duration: 500 });
          opacity.value = withTiming(0.3, { duration: 500 });
          currentStep = (currentStep + 1) % steps.length;
          setStep(currentStep);

          intervals.push(setTimeout(animate, 500));
        }, duration)
      );
    };

    animate();

    return () => intervals.forEach(clearTimeout);
  }, [visible, technique]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  const getStepText = () => {
    switch (technique) {
      case '478':
        return ['Inhale 4s', 'Hold 7s', 'Exhale 8s'][step];
      case 'belly':
        return 'Hand on belly\nBreathe deeply';
      case 'box':
      default:
        return ['Inhale', 'Hold', 'Exhale', 'Hold'][step];
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.content}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <X size={24} color={colors.dark.text} />
          </TouchableOpacity>

          <Text style={typography.h2}>Breathing Anchor</Text>

          <View style={styles.breathingCircle}>
            <Animated.View
              style={[
                styles.circle,
                {
                  width: 100,
                  height: 100,
                  borderRadius: 50,
                  backgroundColor: colors.accent.primary,
                },
                animatedStyle,
              ]}
            />
          </View>

          <Text style={[typography.h3, { textAlign: 'center', marginTop: 24 }]}>
            {getStepText()}
          </Text>

          <Text style={[typography.bodySecondary, { textAlign: 'center', marginTop: 12 }]}>
            {technique === 'box' ? 'Box Breathing' : technique === '478' ? '4-7-8 Technique' : 'Belly Breathing'}
          </Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: `rgba(10, 10, 10, 0.9)`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    backgroundColor: colors.dark.surface1,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    width: '85%',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
  },
  breathingCircle: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  circle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
