import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useState } from 'react';
import Animated, { FadeInUp, FadeOutDown } from 'react-native-reanimated';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { Button } from './Button';

interface Props {
  visible: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export function EveningRitual({ visible, onClose, onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [reflection, setReflection] = useState('');
  const [worry, setWorry] = useState('');

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    setReflection('');
    setWorry('');
    setStep(0);
    onComplete();
  };

  const getContent = () => {
    switch (step) {
      case 0:
        return (
          <View style={styles.stepContent}>
            <Text style={typography.h3}>Reflect</Text>
            <Text style={[typography.bodySecondary, { marginTop: 12 }]}>
              Complete your day in one sentence.
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Your reflection..."
              placeholderTextColor={colors.dark.textTertiary}
              value={reflection}
              onChangeText={setReflection}
              multiline
            />
            <Button
              title="Next"
              onPress={handleNext}
              disabled={reflection.trim().length === 0}
              size="large"
            />
          </View>
        );
      case 1:
        return (
          <View style={styles.stepContent}>
            <Text style={typography.h3}>Release</Text>
            <Text style={[typography.bodySecondary, { marginTop: 12 }]}>
              Let go of one worry
            </Text>
            <TextInput
              style={styles.input}
              placeholder="What's weighing on you..."
              placeholderTextColor={colors.dark.textTertiary}
              value={worry}
              onChangeText={setWorry}
              multiline
            />
            <View style={styles.animation}>
              <Text style={styles.disappearText}>✨</Text>
            </View>
            <Button
              title="Next"
              onPress={handleNext}
              disabled={worry.trim().length === 0}
              size="large"
            />
          </View>
        );
      case 2:
        return (
          <View style={styles.stepContent}>
            <Text style={typography.h3}>Prepare for Rest</Text>
            <Text style={[typography.bodySecondary, { marginTop: 12 }]}>
              You've earned this rest
            </Text>
            <Text style={[typography.h1, { marginTop: 24, textAlign: 'center' }]}>
              😴
            </Text>
            <Text style={[typography.body, { marginTop: 24, textAlign: 'center' }]}>
              Sleep well. Tomorrow is new.
            </Text>
            <Button
              title="Complete"
              onPress={handleComplete}
              size="large"
            />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <Animated.View
          style={styles.content}
          entering={FadeInUp}
          exiting={FadeOutDown}>
          {getContent()}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: `rgba(10, 10, 10, 0.95)`,
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: colors.dark.surface1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 32,
    minHeight: '60%',
  },
  stepContent: {
    gap: 16,
  },
  input: {
    backgroundColor: colors.dark.surface2,
    color: colors.dark.text,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.dark.surface3,
    fontSize: 14,
    lineHeight: 20,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  animation: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  disappearText: {
    fontSize: 48,
    opacity: 0.4,
  },
});
