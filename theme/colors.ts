export const colors = {
  dark: {
    bg: '#0a0a0a',
    surface1: '#1a1a1a',
    surface2: '#2a2a2a',
    surface3: '#3a3a3a',
    text: '#f5f5f5',
    textSecondary: '#a8a8a8',
    textTertiary: '#767676',
  },
  accent: {
    primary: '#4dd9ff',
    secondary: '#64b5f6',
    success: '#81c784',
    warning: '#ffb74d',
    error: '#ef5350',
    calm: '#7986cb',
    peaceful: '#64b5f6',
    anxious: '#ff7043',
    stressed: '#ef5350',
    focused: '#4dd9ff',
    tired: '#9575cd',
  },
  gradient: {
    zen: ['#4dd9ff', '#64b5f6', '#81c784'],
    warmth: ['#ffb74d', '#ff9800', '#f57c00'],
  },
} as const;

export const opacity = {
  disabled: 0.4,
  secondary: 0.7,
  hover: 0.85,
} as const;
