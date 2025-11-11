import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTranslation } from "react-i18next";
import { SafeArea } from '@/components/SafeArea';
import { Watermark } from '@/components/Watermark';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { storage } from '@/utils/storage';
import { getToday, getOptimalFocusHour } from '@/utils/dateHelpers';
import { DashboardStats } from '@/types';
import Svg, { Circle, Line, Text as SvgText } from 'react-native-svg';

export default function DashboardScreen() {
  const { t } = useTranslation();
  const [stats, setStats] = useState<DashboardStats>({
    focusSessionsToday: 0,
    totalFocusMinutes: 0,
    habitStreak: 0,
    emotionalTrend: 'balanced',
    optimalFocusHour: '09:00',
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const sessions = await storage.getFocusSessions();
    const habits = await storage.getHabits();
    const journal = await storage.getJournalEntries();

    const todaySessions = sessions.filter(s => s.date === getToday());
    const totalMinutes = todaySessions.reduce((acc, s) => acc + s.duration, 0);

    const maxStreak = Math.max(0, ...habits.map(h => h.streak));

    const emotionCounts = journal.reduce(
      (acc, entry) => {
        acc[entry.emotion] = (acc[entry.emotion] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    const trend = Object.entries(emotionCounts).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] || 'balanced';

    setStats({
      focusSessionsToday: todaySessions.length,
      totalFocusMinutes: totalMinutes,
      habitStreak: maxStreak,
      emotionalTrend: trend,
      optimalFocusHour: getOptimalFocusHour(sessions),
    });
  };

  const ConcentricCircles = () => {
    const size = 260;
    const center = size / 2;
    const r1 = 80;
    const r2 = 110;
    const r3 = 140;

    return (
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle cx={center} cy={center} r={r3} stroke={colors.accent.primary} strokeWidth="1" fill="none" opacity="0.2" />
        <Circle cx={center} cy={center} r={r2} stroke={colors.accent.secondary} strokeWidth="1" fill="none" opacity="0.3" />
        <Circle cx={center} cy={center} r={r1} stroke={colors.accent.success} strokeWidth="1" fill="none" opacity="0.4" />
        <Circle
          cx={center}
          cy={center - r1}
          r="4"
          fill={colors.accent.primary}
        />
        <Circle
          cx={center}
          cy={center - r2}
          r="4"
          fill={colors.accent.secondary}
        />
        <Circle
          cx={center}
          cy={center - r3}
          r="4"
          fill={colors.accent.success}
        />
      </Svg>
    );
  };

  return (
    <SafeArea>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={typography.h2}>{t('dashboard.title')}</Text>
        </View>

        <View style={styles.chartsSection}>
          <View style={styles.circlesContainer}>
            <ConcentricCircles />
            <View style={styles.circlesLegend}>
              <View style={styles.legendItem}>
                <View
                  style={[
                    styles.legendDot,
                    { backgroundColor: colors.accent.primary },
                  ]}
                />
                <Text style={typography.small}>{t('dashboard.focus')}</Text>
              </View>
              <View style={styles.legendItem}>
                <View
                  style={[
                    styles.legendDot,
                    { backgroundColor: colors.accent.secondary },
                  ]}
                />
                <Text style={typography.small}>{t('dashboard.habits')}</Text>
              </View>
              <View style={styles.legendItem}>
                <View
                  style={[
                    styles.legendDot,
                    { backgroundColor: colors.accent.success },
                  ]}
                />
                <Text style={typography.small}>{t('dashboard.clarity')}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={typography.h4}>{stats.focusSessionsToday}</Text>
            <Text style={typography.small}>{t('dashboard.focusMinutes')}</Text>
            <Text style={typography.body}>{stats.totalFocusMinutes}</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={typography.h4}>{stats.habitStreak}</Text>
            <Text style={typography.small}>{t('dashboard.habitConsistency')}</Text>
            <Text style={typography.body}>🔥</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={typography.h4}>{stats.emotionalTrend}</Text>
            <Text style={typography.small}>{t('dashboard.emotionalTrend')}</Text>
            <View style={styles.trendEmoji}>
              {stats.emotionalTrend === 'peaceful' && <Text>🧘</Text>}
              {stats.emotionalTrend === 'calm' && <Text>😌</Text>}
              {stats.emotionalTrend === 'focused' && <Text>⚡</Text>}
              {stats.emotionalTrend === 'stressed' && <Text>😰</Text>}
              {stats.emotionalTrend === 'tired' && <Text>😴</Text>}
              {stats.emotionalTrend === 'anxious' && <Text>😟</Text>}
            </View>
          </View>
        </View>

        <View style={styles.insightSection}>
          <Text style={typography.h4}>{t('dashboard.weeklyInsight')}</Text>
          <View style={styles.insightCard}>
            <Text style={typography.h2}>{stats.optimalFocusHour}</Text>
            <Text style={typography.small}>Peak Focus Time</Text>
          </View>
        </View>

        <View style={styles.spacer} />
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
  chartsSection: {
    alignItems: 'center',
    marginVertical: 32,
  },
  circlesContainer: {
    alignItems: 'center',
    gap: 16,
  },
  circlesLegend: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statsGrid: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.dark.surface2,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent.primary,
  },
  insightSection: {
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  insightCard: {
    backgroundColor: colors.dark.surface2,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: colors.accent.secondary,
  },
  trendEmoji: {
    marginTop: 8,
    fontSize: 32,
  },
  spacer: {
    height: 20,
  },
});
