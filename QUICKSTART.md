# ZenFlow Labs - Quick Start Guide

## Getting Started

### Prerequisites
- Node.js installed
- npm or yarn package manager
- Expo Go app (for mobile preview)

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Start the development server**
```bash
npm run dev
```

3. **View in Expo Go**
- Open Expo Go app on your phone
- Scan the QR code displayed in terminal
- App will load instantly

4. **Alternative: Web Preview**
Press `w` in the dev server to open in browser

### Build for Production

```bash
npm run build:web
```

## Main Features at a Glance

### 🎯 Focus Tab
- Create timed focus sessions (Pomodoro style)
- Choose from 6 ambient sounds
- Customize work/break durations
- Track daily focus time

### 🎪 Habits Tab (Home)
- Add custom habits or use suggested ones
- Track daily completions
- See 7-day streaks
- Celebrate milestones

### 📔 Journal Tab
- Daily prompts (rotates through 6)
- Log emotions and reflections
- Get personalized feedback
- Track emotional trends

### 🧘 Breathing Tab
- 3 breathing techniques available
- Access anytime from Home
- Guided visual animations
- Calming experience

### 📊 Dashboard Tab
- Concentric circles visualization
- 3 data layers: Focus, Habits, Clarity
- Weekly insights
- Optimal focus time analysis

### ⚙️ Settings Tab
- Toggle language (English/Bahasa Indonesia)
- Customize Pomodoro times
- Enable/disable sound & haptics
- Set personal mantra
- Export/delete all data

## Keyboard Controls (Web)

- `w` - Open web preview
- `i` - Open iOS simulator (if available)
- `a` - Open Android emulator (if available)
- `r` - Reload app
- `q` - Exit

## File Structure

```
zenflow-labs/
├── app/              # Main screens & navigation
├── components/       # Reusable UI components
├── theme/           # Colors & typography
├── utils/           # Helper functions
├── types/           # TypeScript definitions
├── i18n/            # Translations (EN & ID)
└── hooks/           # Custom React hooks
```

## Customization

### Change Primary Color
Edit `theme/colors.ts` → `accent.primary`

### Add a New Ambience
1. Add to `types/index.ts` → `Ambience` type
2. Add label in `i18n/resources.json`
3. Add case in focus screen

### Modify Breathing Techniques
Edit `components/BreathingGuide.tsx` → `getSteps()` function

### Adjust Habit Suggestions
Edit `app/(tabs)/habits.tsx` → `SUGGESTED_HABITS` array

### Change Watermark Text
Edit `components/Watermark.tsx` and `i18n/resources.json`

## Data & Privacy

✅ **100% Offline**
- All data stored locally on device
- No internet connection required
- No cloud sync

✅ **Complete Privacy**
- No login required
- No tracking
- No analytics
- No third-party services

✅ **Data Control**
- Export all data (Settings → Export All Data)
- Delete all data (Settings → Delete All Data)
- Data format: JSON

## Troubleshooting

### App won't load
- Clear Expo cache: `npm start -- --clear`
- Restart dev server: Press Ctrl+C, then `npm run dev`

### Translations not updating
- Clear i18n cache in Settings
- Restart dev server
- Refresh Expo app

### Storage not working
- AsyncStorage needs Android/iOS build
- Web preview uses browser localStorage

### Haptics not working
- Only works on physical devices
- Web & simulator show visual feedback instead

## Performance Tips

- Keep total habits < 50 for best performance
- Journal entries limited by device storage
- Dashboard recomputes on every visit (intentional)
- All animations disabled if device is low on memory

## Code Quality

```bash
# Type checking
npm run typecheck

# Linting
npm run lint
```

## Deployment Options

1. **Expo Go** (fastest for testing)
   - No build required
   - Live reloading
   - Perfect for development

2. **Expo Development Build**
   ```bash
   eas build --platform ios --profile preview
   ```

3. **Web Export**
   ```bash
   npm run build:web
   ```

4. **App Store/Play Store**
   ```bash
   eas build --platform all
   ```

## API Documentation

### Storage API
```typescript
import { storage } from '@/utils/storage';

// Focus Sessions
await storage.getFocusSessions();
await storage.addFocusSession(session);

// Habits
await storage.getHabits();
await storage.addHabit(habit);
await storage.updateHabit(id, updates);

// Journal
await storage.getJournalEntries();
await storage.addJournalEntry(entry);

// Settings
await storage.getSettings();
await storage.updateSettings(updates);

// Export/Delete
await storage.exportAllData();
await storage.deleteAllData();
```

### i18n API
```typescript
import { useTranslation } from 'react-i18next';
import { changeLanguage } from '@/utils/i18n';

// In components
const { t, i18n } = useTranslation();

// Change language
await changeLanguage('id'); // or 'en'

// Use translations
<Text>{t('focus.title')}</Text>
<Text>{t('focus.focusStats', { percent: 82 })}</Text>
```

## Support

For issues or feature requests, refer to ZENFLOW_FEATURES.md

---

**Ready to start?** Run `npm run dev` and begin your mindful journey! 🧘
