import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { FocusSession, Habit, JournalEntry, WeeklyLetter, UserSettings } from '@/types';

const KEYS = {
  FOCUS_SESSIONS: 'zenflow_focus_sessions',
  HABITS: 'zenflow_habits',
  JOURNAL_ENTRIES: 'zenflow_journal',
  WEEKLY_LETTERS: 'zenflow_letters',
  SETTINGS: 'zenflow_settings',
  GARDEN_PETALS: 'zenflow_petals',
};

export const storage = {
  async getFocusSessions(): Promise<FocusSession[]> {
    const data = await AsyncStorage.getItem(KEYS.FOCUS_SESSIONS);
    return data ? JSON.parse(data) : [];
  },

  async addFocusSession(session: FocusSession): Promise<void> {
    const sessions = await this.getFocusSessions();
    sessions.push(session);
    await AsyncStorage.setItem(KEYS.FOCUS_SESSIONS, JSON.stringify(sessions));
  },

  async getHabits(): Promise<Habit[]> {
    const data = await AsyncStorage.getItem(KEYS.HABITS);
    return data ? JSON.parse(data) : [];
  },

  async addHabit(habit: Habit): Promise<void> {
    const habits = await this.getHabits();
    habits.push(habit);
    await AsyncStorage.setItem(KEYS.HABITS, JSON.stringify(habits));
  },

  async updateHabit(habitId: string, updates: Partial<Habit>): Promise<void> {
    const habits = await this.getHabits();
    const index = habits.findIndex(h => h.id === habitId);
    if (index !== -1) {
      habits[index] = { ...habits[index], ...updates };
      await AsyncStorage.setItem(KEYS.HABITS, JSON.stringify(habits));
    }
  },

  async deleteHabit(habitId: string): Promise<void> {
    const habits = await this.getHabits();
    const filtered = habits.filter(h => h.id !== habitId);
    await AsyncStorage.setItem(KEYS.HABITS, JSON.stringify(filtered));
  },

  async getJournalEntries(): Promise<JournalEntry[]> {
    const data = await AsyncStorage.getItem(KEYS.JOURNAL_ENTRIES);
    return data ? JSON.parse(data) : [];
  },

  async addJournalEntry(entry: JournalEntry): Promise<void> {
    const entries = await this.getJournalEntries();
    entries.push(entry);
    await AsyncStorage.setItem(KEYS.JOURNAL_ENTRIES, JSON.stringify(entries));
  },

  async getWeeklyLetters(): Promise<WeeklyLetter[]> {
    const data = await AsyncStorage.getItem(KEYS.WEEKLY_LETTERS);
    return data ? JSON.parse(data) : [];
  },

  async addWeeklyLetter(letter: WeeklyLetter): Promise<void> {
    const letters = await this.getWeeklyLetters();
    letters.push(letter);
    await AsyncStorage.setItem(KEYS.WEEKLY_LETTERS, JSON.stringify(letters));
  },

  async updateWeeklyLetter(
    letterId: string,
    updates: Partial<WeeklyLetter>
  ): Promise<void> {
    const letters = await this.getWeeklyLetters();
    const index = letters.findIndex(l => l.id === letterId);
    if (index !== -1) {
      letters[index] = { ...letters[index], ...updates };
      await AsyncStorage.setItem(KEYS.WEEKLY_LETTERS, JSON.stringify(letters));
    }
  },

  async getSettings(): Promise<UserSettings> {
    const data = await AsyncStorage.getItem(KEYS.SETTINGS);
    return data
      ? JSON.parse(data)
      : {
          language: 'en',
          pomodoroWork: 25,
          pomodoroBreak: 5,
          soundEnabled: true,
          hapticsEnabled: true,
          eveningRitualTime: '21:00',
          darkMode: true,
          personalMantra: 'I am enough. I flow.',
        };
  },

  async updateSettings(settings: Partial<UserSettings>): Promise<void> {
    const current = await this.getSettings();
    const updated = { ...current, ...settings };
    await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(updated));
  },

  async getGardenPetals(): Promise<number> {
    const data = await AsyncStorage.getItem(KEYS.GARDEN_PETALS);
    return data ? parseInt(data) : 0;
  },

  async addGardenPetal(): Promise<void> {
    const petals = await this.getGardenPetals();
    await AsyncStorage.setItem(KEYS.GARDEN_PETALS, String(petals + 1));
  },

  async exportAllData(): Promise<string> {
    const sessions = await this.getFocusSessions();
    const habits = await this.getHabits();
    const journal = await this.getJournalEntries();
    const letters = await this.getWeeklyLetters();
    const settings = await this.getSettings();
    const petals = await this.getGardenPetals();

    const exportData = {
      exportDate: new Date().toISOString(),
      version: '1.0',
      data: {
        focusSessions: sessions,
        habits,
        journalEntries: journal,
        weeklyLetters: letters,
        settings,
        gardenPetals: petals,
      },
    };

    return JSON.stringify(exportData, null, 2);
  },

  async deleteAllData(): Promise<void> {
    await AsyncStorage.multiRemove(Object.values(KEYS));
  },
};
