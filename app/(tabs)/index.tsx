import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from "react-i18next";
import { SafeArea } from '@/components/SafeArea';
import { Watermark } from '@/components/Watermark';
import { Button } from '@/components/Button';
import { BreathingGuide } from '@/components/BreathingGuide';
import { EveningRitual } from '@/components/EveningRitual';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { storage } from '@/utils/storage';
import { Wind, Moon, Coffee } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [showBreathing, setShowBreathing] = useState(false);
  const [showEvening, setShowEvening] = useState(false);
  const [breathingTechnique, setBreathingTechnique] = useState<'box' | '478' | 'belly'>('box');
  const [stats, setStats] = useState({ sessions: 0, habits: 0, entries: 0 });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const [sessions, habits, entries] = await Promise.all([
      storage.getFocusSessions(),
      storage.getHabits(),
      storage.getJournalEntries(),
    ]);

    const today = new Date().toISOString().split('T')[0];
    const todaySessions = sessions.filter(s => s.date === today).length;
    const completedHabits = habits.filter(h => h.lastCompletedAt === today).length;

    setStats({
      sessions: todaySessions,
      habits: completedHabits,
      entries: entries.length,
    });
  };

  return (
    <SafeArea>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={typography.h1}>ZenFlow Labs</Text>
          <Text style={typography.bodySecondary}>
            Designing mindful mobile tools for daily focus, habit-building, and stress clarity.
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={typography.h2}>{stats.sessions}</Text>
            <Text style={typography.small}>Focus sessions</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={typography.h2}>{stats.habits}</Text>
            <Text style={typography.small}>Habits today</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={typography.h2}>{stats.entries}</Text>
            <Text style={typography.small}>Reflections</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={typography.h3}>Quick Access</Text>
          <View style={styles.quickButtons}>
            <TouchableOpacity
              style={[styles.quickButton, { backgroundColor: colors.accent.primary }]}
              onPress={() => router.push('/(tabs)/focus')}>
              <Coffee size={24} color={colors.dark.bg} />
              <Text style={[typography.small, { color: colors.dark.bg }]}>
                Start Focus
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickButton, { backgroundColor: colors.accent.secondary }]}
              onPress={() => {
                setBreathingTechnique('box');
                setShowBreathing(true);
              }}>
              <Wind size={24} color={colors.dark.bg} />
              <Text style={[typography.small, { color: colors.dark.bg }]}>
                Breathe
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickButton, { backgroundColor: colors.accent.calm }]}
              onPress={() => setShowEvening(true)}>
              <Moon size={24} color={colors.dark.bg} />
              <Text style={[typography.small, { color: colors.dark.bg }]}>
                Evening
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={typography.h3}>Navigation</Text>
          <Button
            title="Go to Habits"
            onPress={() => router.push('/(tabs)')}
            variant="secondary"
            size="large"
            style={styles.button}
          />
          <Button
            title="Go to Journal"
            onPress={() => router.push('/(tabs)/journal')}
            variant="secondary"
            size="large"
            style={styles.button}
          />
          <Button
            title="Go to Dashboard"
            onPress={() => router.push('/(tabs)/dashboard')}
            variant="secondary"
            size="large"
            style={styles.button}
          />
        </View>
      </ScrollView>

      <BreathingGuide
        visible={showBreathing}
        onClose={() => setShowBreathing(false)}
        technique={breathingTechnique}
      />

      <EveningRitual
        visible={showEvening}
        onClose={() => setShowEvening(false)}
        onComplete={() => {
          setShowEvening(false);
          loadStats();
        }}
      />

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
    paddingVertical: 24,
    gap: 8,
  },
  statsRow: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.dark.surface2,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  quickButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  quickButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    gap: 6,
  },
  button: {
    marginBottom: 8,
  },
});
