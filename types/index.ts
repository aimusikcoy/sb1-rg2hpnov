export interface FocusSession {
  id: string;
  date: string;
  duration: number;
  completed: boolean;
  ambience: string;
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  createdAt: string;
  lastCompletedAt?: string;
  streak: number;
}

export interface JournalEntry {
  id: string;
  date: string;
  prompt: string;
  content: string;
  emotion: 'calm' | 'peaceful' | 'anxious' | 'stressed' | 'focused' | 'tired';
  timestamp: number;
}

export interface WeeklyLetter {
  id: string;
  weekStart: string;
  content: string;
  createdAt: string;
  revealedAt?: string;
}

export interface UserSettings {
  language: 'en' | 'id';
  pomodoroWork: number;
  pomodoroBreak: number;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  eveningRitualTime: string;
  darkMode: boolean;
  personalMantra: string;
}

export type Ambience = 'rain' | 'forest' | 'river' | 'fire' | 'ocean' | 'birds';

export interface DashboardStats {
  focusSessionsToday: number;
  totalFocusMinutes: number;
  habitStreak: number;
  emotionalTrend: string;
  optimalFocusHour: string;
}
