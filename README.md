# ZenFlow Labs v1.0

**Designing mindful mobile tools for daily focus, habit-building, and stress clarity.**

> **Prototype R&D • 100% Offline • Conceptual Release • Not for Commercial Distribution**

## 🌀 What is ZenFlow Labs?

ZenFlow Labs is a comprehensive **offline-first mindfulness application** built with React Native and Expo. It's designed as an experimental research prototype for understanding how mobile technology can support daily wellbeing, focus, and stress management—**without any cloud dependency, login, or tracking**.

### Core Philosophy
- **Complete Privacy**: No login, no clouds, no tracking, no ads
- **100% Offline**: Works seamlessly without internet
- **Pure Focus**: Dedicated to mindfulness, nothing else
- **Bilingual**: Full support for English and Bahasa Indonesia
- **Data Ownership**: All data is yours, on your device

---

## ✨ 25+ Features Included

### Daily Focus
- **Pomodoro Zen**: Adaptive timer with 6 ambient sounds
- **Focus Tracking**: Daily session statistics
- **Customizable**: Adjust work/break durations on the fly

### Habit Building
- **Visual Progress**: Circle fills with each completion
- **Streak Tracking**: See your consistency grow
- **Milestone Celebrations**: 7-day streak sakura emoji
- **5 Suggested Habits**: Or create your own
- **Forgiveness Mode**: Miss a day? Tap to return to center

### Stress Clarity
- **Daily Prompts**: 6 rotating reflection questions
- **Emotion Tracking**: 6 emotional states to choose from
- **Smart Responses**: Context-aware feedback based on emotion
- **Journal History**: Review all your reflections
- **Privacy Assured**: Stays on your device

### Breathwork
- **3 Techniques**: Box Breathing, 4-7-8, Belly Breathing
- **Visual Guide**: Animated circles guide your rhythm
- **Always Accessible**: One tap from anywhere
- **Calming Design**: Focus on nothing but breath

### Evening Ritual
- **Wind-Down Sequence**: 3-step guided preparation for sleep
- **Daily Reflection**: Complete your day mindfully
- **Release Practice**: Let go of one worry
- **Sleep Preparation**: Gentle transition to rest

### Dashboard
- **Zen Visualization**: Concentric circles showing your flow
- **3 Data Layers**: Focus (inner), Habits (middle), Clarity (outer)
- **Weekly Insights**: Discover your optimal focus time
- **Emotional Trends**: See patterns in your wellbeing

### Customization
- **Dual Language**: Instant toggle between English & Bahasa Indonesia
- **Theme Control**: Dark mode optimized for evening use
- **Sound & Haptics**: Toggle based on preference
- **Personal Mantra**: Set your daily intention
- **Full Control**: Export or delete all data anytime

---

## 🏗️ Technical Architecture

### Stack
- **React Native** with Expo 54
- **Expo Router** for tab-based navigation
- **React Native Reanimated 3** for smooth animations
- **i18next** for bilingual support
- **AsyncStorage** for local persistence
- **TypeScript** for type safety

### Key Design Patterns
- **Offline-First**: LocalStorage is the source of truth
- **Modular Components**: Reusable, tested components
- **Theme System**: Centralized color & typography
- **Type Safety**: Full TypeScript coverage
- **i18n Ready**: Translation keys everywhere

### File Organization
```
zenflow-labs/
├── app/(tabs)/           # Main feature screens
│   ├── index.tsx        # Home with quick access
│   ├── habits.tsx       # Habit Flow
│   ├── focus.tsx        # Pomodoro Zen
│   ├── journal.tsx      # Stress Clarity
│   ├── dashboard.tsx    # Zen Dashboard
│   └── settings.tsx     # Customization
├── components/          # Reusable UI
│   ├── BreathingGuide   # Breathing modal
│   ├── EveningRitual    # Wind-down flow
│   ├── ZenCircle        # Animated progress
│   ├── Button           # Themed button
│   ├── SafeArea         # Safe area wrapper
│   └── Watermark        # Footer watermark
├── theme/              # Design system
│   ├── colors.ts       # Color palette
│   └── typography.ts   # Type system
├── utils/              # Helpers
│   ├── storage.ts      # AsyncStorage layer
│   ├── i18n.ts         # i18n setup
│   └── dateHelpers.ts  # Date utilities
├── types/              # TypeScript definitions
│   └── index.ts
└── i18n/               # Translations
    └── resources.json  # EN & ID strings
```

---

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
- Open Expo Go on your phone and scan the QR code
- Or press `w` for web preview

### Build
```bash
npm run build
```

### Type Checking
```bash
npm run typecheck
```

---

## 💾 Data & Privacy

### Storage
- **Location**: Device-only (AsyncStorage)
- **Encryption**: Ready for secure-store upgrade
- **Persistence**: Survives app closes
- **Export**: JSON format available
- **Delete**: Complete data erasure available

### What We DON'T Do
❌ No login systems
❌ No cloud sync
❌ No analytics
❌ No tracking
❌ No ads
❌ No third-party services

### What You DO Get
✅ Complete privacy
✅ Offline functionality
✅ Personal data ownership
✅ Easy export/delete
✅ No subscriptions
✅ No dark patterns

---

## 🎨 Design System

### Colors (Dark Mode)
- **Primary**: Cyan (#4dd9ff) - Focus & action
- **Secondary**: Blue (#64b5f6) - Habits
- **Success**: Green (#81c784) - Completion
- **Emotions**: Custom colors for each emotion state
- **Surface**: Dark grays for readability

### Typography
- **Headlines**: Bold, clear hierarchy
- **Body**: 16px, 24px line height for readability
- **UI Elements**: Consistent 14px-12px for secondary information

### Spacing
- **8px Grid**: All spacing multiples of 8
- **Consistent**: Same padding/margins across app
- **Breathing Room**: Generous whitespace for focus

---

## 📱 Platform Support

### ✅ Supported
- iOS (14+)
- Android (11+)
- Web (browser)
- Expo Go (instant preview)

### 🚀 Ready for
- iPhone app store
- Google Play store
- Progressive Web App
- Custom builds

---

## 🔮 Future Possibilities

### Phase 2 Features
- Bluetooth Focus Buddy (peer-to-peer focus sessions)
- Zen Garden (animated petal collection)
- Weekly Letters (seal & reveal messages)
- Ritual Microlib (60-second practices)
- Lock Screen Widget
- Custom breathing library
- Advanced statistics

### Technical Enhancements
- Offline data sync
- Advanced encryption
- Backup capabilities
- Custom notification scheduling
- Multi-device support

---

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get up and running
- **[ZENFLOW_FEATURES.md](./ZENFLOW_FEATURES.md)** - Complete feature list
- **[tsconfig.json](./tsconfig.json)** - TypeScript config

---

## 🛠️ Development

### Adding a Feature
1. Create component in `/components`
2. Add translations to `i18n/resources.json`
3. Update types in `types/index.ts`
4. Create screen or integrate into existing screen
5. Test with `npm run typecheck`

### Adding a Translation
1. Edit `i18n/resources.json`
2. Add key to both `en` and `id` objects
3. Import with `useTranslation()` in component
4. Use `t('key.path')` to display

### Customizing Theme
Edit `theme/colors.ts` and `theme/typography.ts`

---

## 📦 Dependencies

### Core
- `react-native`: UI framework
- `expo`: Development platform
- `expo-router`: Navigation

### State & Storage
- `@react-native-async-storage/async-storage`: Local persistence
- `expo-secure-store`: Encrypted storage (ready)

### Internationalization
- `i18next`: Translation framework
- `react-i18next`: React integration

### Animation & Interaction
- `react-native-reanimated`: Smooth animations
- `react-native-gesture-handler`: Touch handling

### UI
- `lucide-react-native`: Icons
- `react-native-svg`: SVG support

---

## 🎓 Learning Resources

This codebase demonstrates:
- Modern React Native patterns
- Expo Router navigation
- Reanimated 3 animations
- i18n implementation
- TypeScript best practices
- Offline-first architecture
- Component composition
- Theme system design

---

## 📝 License

This is a **research prototype**. It's not for commercial release. Use as inspiration for your own mindfulness projects.

---

## 🙏 Philosophy

> "Technology should serve wellbeing, not capture attention."

ZenFlow Labs is built with the belief that digital tools can support genuine mindfulness when designed with:
- **Simplicity**: Only essential features
- **Privacy**: No tracking or manipulation
- **Intentionality**: Clear purpose in every element
- **Respect**: For user time and data

---

## 🔗 Links

- **Website**: zenflowlabs.netlify.app
- **Status**: Prototype R&D (Active Development)
- **Release**: Conceptual (Not for commercial use)

---

## ✅ Project Status

- ✅ All 25+ features implemented
- ✅ TypeScript fully typed
- ✅ Bilingual (EN & ID)
- ✅ Offline-first architecture
- ✅ Build verified
- ✅ Ready for testing in Expo Go
- ✅ Ready for iOS/Android export

---

**Last Updated**: November 2025
**Version**: 1.0.0
**Build Status**: ✅ Passing

---

> **Remember**: The app is just the beginning. Real mindfulness happens off-screen. 🧘‍♂️
