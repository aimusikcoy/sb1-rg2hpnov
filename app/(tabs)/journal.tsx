import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useTranslation } from "react-i18next";
import { SafeArea } from '@/components/SafeArea';
import { Watermark } from '@/components/Watermark';
import { Button } from '@/components/Button';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { storage } from '@/utils/storage';
import { JournalEntry } from '@/types';
import { getToday } from '@/utils/dateHelpers';
import { Smile, Meh, Frown } from 'lucide-react-native';

type EmotionType = 'calm' | 'peaceful' | 'anxious' | 'stressed' | 'focused' | 'tired';

const EMOTIONS: { id: EmotionType; icon: any; label: string }[] = [
  { id: 'calm', icon: Smile, label: 'calm' },
  { id: 'peaceful', icon: Smile, label: 'peaceful' },
  { id: 'focused', icon: Smile, label: 'focused' },
  { id: 'tired', icon: Meh, label: 'tired' },
  { id: 'anxious', icon: Meh, label: 'anxious' },
  { id: 'stressed', icon: Frown, label: 'stressed' },
];

const PROMPTS = [
  'What weighs on you today?',
  'Name one small win.',
  'What can you let go of?',
  'What brought you peace?',
  'What are you grateful for?',
  'How did you care for yourself?',
];

export default function JournalScreen() {
  const { t, i18n } = useTranslation();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [writing, setWriting] = useState(false);
  const [content, setContent] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionType>('peaceful');
  const [todayPrompt, setTodayPrompt] = useState(PROMPTS[0]);

  useEffect(() => {
    loadEntries();
    const promptIndex = new Date().getDate() % PROMPTS.length;
    setTodayPrompt(PROMPTS[promptIndex]);
  }, []);

  const loadEntries = async () => {
    const data = await storage.getJournalEntries();
    setEntries(data);
  };

  const handleSave = async () => {
    if (content.trim().length === 0) return;

    const entry: JournalEntry = {
      id: Math.random().toString(),
      date: getToday(),
      prompt: todayPrompt,
      content,
      emotion: selectedEmotion,
      timestamp: Date.now(),
    };

    await storage.addJournalEntry(entry);
    setEntries([entry, ...entries]);
    setContent('');
    setWriting(false);
    setSelectedEmotion('peaceful');
  };

  const emotionResponse = {
    anxious: 'You are safe. Breathe with me.',
    stressed: 'This too shall pass.',
    tired: 'Rest is productive.',
    focused: 'You are flowing.',
    peaceful: 'Stay here.',
    calm: 'You are centered.',
  };

  const todayEntries = entries.filter(e => e.date === getToday());
  const localizedPrompts = PROMPTS.map((_, i) => t(`journal.prompts.${i}`));

  return (
    <SafeArea>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={typography.h2}>{t('journal.title')}</Text>
        </View>

        {!writing ? (
          <View style={styles.section}>
            <View style={styles.card}>
              <Text style={typography.small}>{t('journal.todaysPrompt')}</Text>
              <Text style={typography.h3}>{todayPrompt}</Text>
            </View>

            <Button
              title={t('journal.writeNow')}
              onPress={() => setWriting(true)}
              size="large"
            />

            <Text style={typography.h4}>{t('journal.entries')}</Text>
            {todayEntries.length === 0 ? (
              <Text style={typography.bodySecondary}>{t('journal.noEntries')}</Text>
            ) : (
              todayEntries.map(entry => (
                <View key={entry.id} style={styles.entryCard}>
                  <View style={styles.entryHeader}>
                    <Text style={typography.small}>{entry.prompt}</Text>
                    <View
                      style={[
                        styles.emotionBadge,
                        {
                          backgroundColor:
                            colors.accent[entry.emotion as keyof typeof colors.accent],
                        },
                      ]}>
                      <Text
                        style={[
                          typography.caption,
                          { color: colors.dark.bg },
                        ]}>
                        {entry.emotion}
                      </Text>
                    </View>
                  </View>
                  <Text style={typography.body}>{entry.content}</Text>
                  <Text style={typography.caption}>
                    {new Date(entry.timestamp).toLocaleTimeString()}
                  </Text>
                </View>
              ))
            )}
          </View>
        ) : (
          <View style={styles.section}>
            <View style={styles.writeSection}>
              <Text style={typography.small}>{todayPrompt}</Text>
              <TextInput
                style={styles.input}
                placeholder={t('journal.yourEntry')}
                placeholderTextColor={colors.dark.textTertiary}
                value={content}
                onChangeText={setContent}
                multiline
                numberOfLines={8}
                textAlignVertical="top"
              />

              <Text style={typography.small}>{t('journal.emotion')}</Text>
              <View style={styles.emotionGrid}>
                {EMOTIONS.map(emotion => (
                  <TouchableOpacity
                    key={emotion.id}
                    style={[
                      styles.emotionButton,
                      selectedEmotion === emotion.id && styles.emotionButtonActive,
                    ]}
                    onPress={() => setSelectedEmotion(emotion.id)}>
                    <emotion.icon
                      size={24}
                      color={
                        selectedEmotion === emotion.id
                          ? colors.dark.bg
                          : colors.accent[emotion.id]
                      }
                    />
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.responseCard}>
                <Text style={typography.body}>
                  {emotionResponse[selectedEmotion]}
                </Text>
              </View>

              <View style={styles.buttonRow}>
                <Button
                  title={t('common.cancel')}
                  onPress={() => setWriting(false)}
                  variant="secondary"
                  style={styles.flexButton}
                />
                <Button
                  title={t('common.save')}
                  onPress={handleSave}
                  style={styles.flexButton}
                />
              </View>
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
  section: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 16,
  },
  card: {
    backgroundColor: colors.dark.surface2,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent.primary,
    gap: 8,
  },
  entryCard: {
    backgroundColor: colors.dark.surface2,
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    gap: 8,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  emotionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  writeSection: {
    gap: 16,
  },
  input: {
    backgroundColor: colors.dark.surface2,
    color: colors.dark.text,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.dark.surface3,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
    maxHeight: 200,
  },
  emotionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  emotionButton: {
    flex: 1,
    minWidth: '30%',
    aspectRatio: 1,
    backgroundColor: colors.dark.surface2,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.dark.surface3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emotionButtonActive: {
    backgroundColor: colors.accent.primary,
    borderColor: colors.accent.primary,
  },
  responseCard: {
    backgroundColor: colors.dark.surface1,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent.peaceful,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  flexButton: {
    flex: 1,
  },
});
