import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
} from 'react-native';
import { useTranslation } from "react-i18next";
import { SafeArea } from '@/components/SafeArea';
import { Watermark } from '@/components/Watermark';
import { Button } from '@/components/Button';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { storage } from '@/utils/storage';
import { Habit } from '@/types';
import { getToday, calculateStreak, formatTimeAgo } from '@/utils/dateHelpers';
import { Plus, Check, RotateCcw } from 'lucide-react-native';

const SUGGESTED_HABITS = [
  { name: 'Drink water', icon: '💧' },
  { name: 'Deep breath', icon: '🌬️' },
  { name: 'Neck stretch', icon: '🧘' },
  { name: 'Walk 2 mins', icon: '🚶' },
  { name: 'Say thanks', icon: '🙏' },
];

export default function HabitsScreen() {
  const { t } = useTranslation();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    const data = await storage.getHabits();
    setHabits(data);
  };

  const handleAddHabit = async (name: string) => {
    const habit: Habit = {
      id: Math.random().toString(),
      name,
      icon: '✓',
      createdAt: getToday(),
      streak: 0,
    };
    await storage.addHabit(habit);
    setHabits([...habits, habit]);
    setNewHabitName('');
    setShowModal(false);
  };

  const handleCompleteHabit = async (habitId: string) => {
    const updated = habits.map(h => {
      if (h.id === habitId) {
        const newStreak = calculateStreak([
          getToday(),
          ...(h.lastCompletedAt ? [h.lastCompletedAt] : []),
        ]);
        return {
          ...h,
          lastCompletedAt: getToday(),
          streak: newStreak,
        };
      }
      return h;
    });
    await Promise.all(
      updated.map(h =>
        h.id === habitId
          ? storage.updateHabit(h.id, {
              lastCompletedAt: getToday(),
              streak: h.streak,
            })
          : Promise.resolve()
      )
    );
    setHabits(updated);
  };

  const handleDeleteHabit = async (habitId: string) => {
    await storage.deleteHabit(habitId);
    setHabits(habits.filter(h => h.id !== habitId));
  };

  const handleResetStreak = async (habitId: string) => {
    const updated = habits.map(h =>
      h.id === habitId ? { ...h, streak: 0 } : h
    );
    await storage.updateHabit(habitId, { streak: 0 });
    setHabits(updated);
  };

  const completedToday = habits.filter(h => h.lastCompletedAt === getToday());

  return (
    <SafeArea>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={typography.h2}>{t('habits.title')}</Text>
          <Text style={typography.bodySecondary}>
            {completedToday.length} / {habits.length} {t('habits.completed')}
          </Text>
        </View>

        {habits.length === 0 && (
          <View style={styles.emptySection}>
            <Text style={typography.body}>{t('habits.suggested')}</Text>
            <View style={styles.suggestedGrid}>
              {SUGGESTED_HABITS.map((habit, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.suggestedButton}
                  onPress={() => handleAddHabit(habit.name)}>
                  <Text style={styles.suggestedIcon}>{habit.icon}</Text>
                  <Text style={typography.caption}>{habit.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {habits.length > 0 && (
          <View style={styles.section}>
            <Text style={typography.h4}>{t('habits.yourHabits')}</Text>
            {habits.map(habit => {
              const isCompletedToday = habit.lastCompletedAt === getToday();
              const streakLabel = habit.streak === 1 ? t('habits.dayStreak', { count: 1 }) : t('habits.daysStreak', { count: habit.streak });
              const isSakuraMilestone = habit.streak === 7;

              return (
                <View
                  key={habit.id}
                  style={[
                    styles.habitCard,
                    isCompletedToday && styles.habitCardCompleted,
                  ]}>
                  <View style={styles.habitContent}>
                    <Text style={typography.h4}>{habit.name}</Text>
                    <View style={styles.habitMeta}>
                      <View
                        style={[
                          styles.streakBadge,
                          isCompletedToday && styles.streakBadgeActive,
                        ]}>
                        <Text style={typography.caption}>
                          {streakLabel}
                        </Text>
                      </View>
                      {isSakuraMilestone && (
                        <Text style={typography.caption}>🌸</Text>
                      )}
                    </View>
                  </View>

                  <View style={styles.habitActions}>
                    {isCompletedToday ? (
                      <>
                        <TouchableOpacity
                          style={styles.actionButton}
                          onPress={() => handleResetStreak(habit.id)}>
                          <RotateCcw size={20} color={colors.accent.warning} />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={[styles.actionButton, styles.actionButtonDelete]}
                          onPress={() => handleDeleteHabit(habit.id)}>
                          <Text style={typography.small}>×</Text>
                        </TouchableOpacity>
                      </>
                    ) : (
                      <TouchableOpacity
                        style={[styles.actionButton, styles.actionButtonComplete]}
                        onPress={() => handleCompleteHabit(habit.id)}>
                        <Check size={20} color={colors.dark.bg} />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        <View style={styles.addButton}>
          <Button
            title={`+ ${t('habits.addHabit')}`}
            onPress={() => setShowModal(true)}
            variant="secondary"
            size="large"
          />
        </View>
      </ScrollView>

      <Modal visible={showModal} transparent animationType="slide">
        <SafeArea>
          <View style={styles.modalContent}>
            <Text style={typography.h3}>{t('habits.addHabit')}</Text>
            <TextInput
              style={styles.input}
              placeholder="Habit name"
              placeholderTextColor={colors.dark.textTertiary}
              value={newHabitName}
              onChangeText={setNewHabitName}
              autoFocus
            />
            <View style={styles.modalButtons}>
              <Button
                title={t('common.cancel')}
                onPress={() => setShowModal(false)}
                variant="secondary"
                style={styles.flexButton}
              />
              <Button
                title={t('common.save')}
                onPress={() => handleAddHabit(newHabitName)}
                style={styles.flexButton}
                disabled={newHabitName.trim().length === 0}
              />
            </View>
          </View>
        </SafeArea>
      </Modal>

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
  emptySection: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    gap: 16,
  },
  suggestedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  suggestedButton: {
    flex: 1,
    minWidth: '30%',
    backgroundColor: colors.dark.surface2,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    gap: 4,
  },
  suggestedIcon: {
    fontSize: 24,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  habitCard: {
    backgroundColor: colors.dark.surface2,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 3,
    borderLeftColor: colors.dark.surface3,
  },
  habitCardCompleted: {
    borderLeftColor: colors.accent.success,
    opacity: 0.7,
  },
  habitContent: {
    flex: 1,
  },
  habitMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  streakBadge: {
    backgroundColor: colors.dark.surface3,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  streakBadgeActive: {
    backgroundColor: colors.accent.success,
  },
  habitActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: colors.dark.surface3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonComplete: {
    backgroundColor: colors.accent.success,
  },
  actionButtonDelete: {
    backgroundColor: colors.accent.error,
  },
  addButton: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
    justifyContent: 'center',
    backgroundColor: colors.dark.bg,
    gap: 20,
  },
  input: {
    backgroundColor: colors.dark.surface2,
    color: colors.dark.text,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.dark.surface3,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  flexButton: {
    flex: 1,
  },
});
