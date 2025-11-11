import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import { useTranslation } from "react-i18next";
import { SafeArea } from '@/components/SafeArea';
import { Watermark } from '@/components/Watermark';
import { Button } from '@/components/Button';
import { ZenCircle } from '@/components/ZenCircle';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { storage } from '@/utils/storage';
import { getToday } from '@/utils/dateHelpers';
import { Ambience, FocusSession } from '@/types';
import * as Haptics from 'expo-haptics';

type FocusState = 'idle' | 'running' | 'paused' | 'break';

const AMBIENCE_LIST: { id: Ambience; label: string }[] = [
  { id: 'rain', label: 'Rain' },
  { id: 'forest', label: 'Forest Wind' },
  { id: 'river', label: 'River Flow' },
  { id: 'fire', label: 'Campfire' },
  { id: 'ocean', label: 'Ocean Waves' },
  { id: 'birds', label: 'Morning Birds' },
];

export default function FocusScreen() {
  const { t } = useTranslation();
  const [state, setState] = useState<FocusState>('idle');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isWorkPhase, setIsWorkPhase] = useState(true);
  const [selectedAmbience, setSelectedAmbience] = useState<Ambience>('rain');
  const [workDuration, setWorkDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);
  const [settings, setSettings] = useState<any>(null);
  const progress = useSharedValue(0);

  useEffect(() => {
    storage.getSettings().then(s => {
      setSettings(s);
      setWorkDuration(s.pomodoroWork);
      setBreakDuration(s.pomodoroBreak);
      setTimeLeft(s.pomodoroWork * 60);
    });
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (state === 'running' && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          const newTime = prev - 1;
          progress.value = withTiming(1 - newTime / ((isWorkPhase ? workDuration : breakDuration) * 60));
          return newTime;
        });
      }, 1000);
    } else if (timeLeft === 0 && state === 'running') {
      if (isWorkPhase) {
        if (settings?.hapticsEnabled) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        setIsWorkPhase(false);
        setTimeLeft(breakDuration * 60);
        setState('idle');
        storage.addFocusSession({
          id: Math.random().toString(),
          date: getToday(),
          duration: workDuration,
          completed: true,
          ambience: selectedAmbience,
        });
        storage.addGardenPetal();
      } else {
        if (settings?.hapticsEnabled) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        setIsWorkPhase(true);
        setTimeLeft(workDuration * 60);
        setState('idle');
      }
    }

    return () => clearInterval(interval);
  }, [state, timeLeft, isWorkPhase, workDuration, breakDuration, settings?.hapticsEnabled]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleStart = () => {
    setState('running');
    progress.value = 0;
  };

  const handlePause = () => {
    setState('paused');
  };

  const handleResume = () => {
    setState('running');
  };

  const handleEnd = () => {
    setState('idle');
    setIsWorkPhase(true);
    setTimeLeft(workDuration * 60);
    progress.value = 0;
  };

  return (
    <SafeArea>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={typography.h2}>{t('focus.title')}</Text>
          <Text style={typography.bodySecondary}>
            {isWorkPhase ? t('focus.workDuration') : t('focus.breakDuration')}
          </Text>
        </View>

        <View style={styles.timerSection}>
          <ZenCircle progress={progress} size={200} color={colors.accent.primary} />
          <Text style={styles.timer}>{formatTime(timeLeft)}</Text>
        </View>

        {state === 'idle' && (
          <View style={styles.section}>
            <Text style={typography.h4}>{t('focus.selectAmbience')}</Text>
            <View style={styles.ambienceGrid}>
              {AMBIENCE_LIST.map(ambience => (
                <TouchableOpacity
                  key={ambience.id}
                  style={[
                    styles.ambienceButton,
                    selectedAmbience === ambience.id && styles.ambienceButtonActive,
                  ]}
                  onPress={() => setSelectedAmbience(ambience.id)}>
                  <Text
                    style={[
                      typography.small,
                      selectedAmbience === ambience.id && {
                        color: colors.dark.bg,
                        fontWeight: '600',
                      },
                    ]}>
                    {t(`focus.ambience.${ambience.id}`)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.settingsRow}>
              <View style={styles.settingItem}>
                <Text style={typography.small}>{t('focus.workDuration')}</Text>
                <View style={styles.inputGroup}>
                  <TouchableOpacity
                    onPress={() =>
                      setWorkDuration(Math.max(5, workDuration - 5))
                    }>
                    <Text style={typography.h4}>−</Text>
                  </TouchableOpacity>
                  <Text style={typography.h3}>{workDuration}</Text>
                  <TouchableOpacity
                    onPress={() =>
                      setWorkDuration(Math.min(90, workDuration + 5))
                    }>
                    <Text style={typography.h4}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.settingItem}>
                <Text style={typography.small}>{t('focus.breakDuration')}</Text>
                <View style={styles.inputGroup}>
                  <TouchableOpacity
                    onPress={() =>
                      setBreakDuration(Math.max(1, breakDuration - 1))
                    }>
                    <Text style={typography.h4}>−</Text>
                  </TouchableOpacity>
                  <Text style={typography.h3}>{breakDuration}</Text>
                  <TouchableOpacity
                    onPress={() =>
                      setBreakDuration(Math.min(30, breakDuration + 1))
                    }>
                    <Text style={typography.h4}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <Button
              title={t('focus.startSession')}
              onPress={handleStart}
              size="large"
              style={styles.button}
            />
          </View>
        )}

        {(state === 'running' || state === 'paused') && (
          <View style={styles.section}>
            <View style={styles.buttonRow}>
              {state === 'running' ? (
                <>
                  <Button
                    title={t('focus.pauseSession')}
                    onPress={handlePause}
                    variant="secondary"
                    style={styles.flexButton}
                  />
                  <Button
                    title={t('focus.endSession')}
                    onPress={handleEnd}
                    variant="secondary"
                    style={styles.flexButton}
                  />
                </>
              ) : (
                <>
                  <Button
                    title={t('focus.resumeSession')}
                    onPress={handleResume}
                    style={styles.flexButton}
                  />
                  <Button
                    title={t('focus.endSession')}
                    onPress={handleEnd}
                    variant="secondary"
                    style={styles.flexButton}
                  />
                </>
              )}
            </View>
          </View>
        )}
      </ScrollView>
      <Watermark />
    </SafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.dark.bg,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  timerSection: {
    alignItems: 'center',
    marginVertical: 32,
    gap: 16,
  },
  timer: {
    ...typography.h1,
    color: colors.accent.primary,
    fontVariant: ['tabular-nums'],
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 16,
  },
  ambienceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  ambienceButton: {
    flex: 1,
    minWidth: '45%',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: colors.dark.surface2,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.dark.surface3,
    alignItems: 'center',
  },
  ambienceButtonActive: {
    backgroundColor: colors.accent.primary,
    borderColor: colors.accent.primary,
  },
  settingsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  settingItem: {
    flex: 1,
    backgroundColor: colors.dark.surface2,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  inputGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  button: {
    marginTop: 8,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  flexButton: {
    flex: 1,
  },
});
