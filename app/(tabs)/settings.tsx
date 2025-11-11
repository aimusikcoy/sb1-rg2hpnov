import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Share,
  Alert,
} from 'react-native';
import { useTranslation } from "react-i18next";
import { SafeArea } from '@/components/SafeArea';
import { Watermark } from '@/components/Watermark';
import { Button } from '@/components/Button';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { storage } from '@/utils/storage';
import { UserSettings } from '@/types';
import { changeLanguage } from '@/utils/i18n';
import { ChevronRight } from 'lucide-react-native';

export default function SettingsScreen() {
  const { t, i18n } = useTranslation();
  const [settings, setSettings] = useState<UserSettings>({
    language: 'en',
    pomodoroWork: 25,
    pomodoroBreak: 5,
    soundEnabled: true,
    hapticsEnabled: true,
    eveningRitualTime: '21:00',
    darkMode: true,
    personalMantra: 'I am enough. I flow.',
  });
  const [mantra, setMantra] = useState(settings.personalMantra);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const data = await storage.getSettings();
    setSettings(data);
    setMantra(data.personalMantra);
  };

  const handleLanguageChange = async (lang: 'en' | 'id') => {
    await changeLanguage(lang);
    setSettings({ ...settings, language: lang });
  };

  const handleSettingChange = async (key: keyof UserSettings, value: any) => {
    const updated = { ...settings, [key]: value };
    await storage.updateSettings(updated);
    setSettings(updated);
  };

  const handleSaveMantra = async () => {
    await handleSettingChange('personalMantra', mantra);
  };

  const handleExport = async () => {
    const data = await storage.exportAllData();
    try {
      await Share.share({
        message: data,
        title: 'ZenFlow Labs Export',
      });
    } catch (error) {
      Alert.alert('Error', 'Could not export data');
    }
  };

  const handleDeleteAll = () => {
    Alert.alert(t('settings.delete'), t('settings.deleteConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: async () => {
          await storage.deleteAllData();
          setSettings({
            language: 'en',
            pomodoroWork: 25,
            pomodoroBreak: 5,
            soundEnabled: true,
            hapticsEnabled: true,
            eveningRitualTime: '21:00',
            darkMode: true,
            personalMantra: 'I am enough. I flow.',
          });
          setMantra('I am enough. I flow.');
          Alert.alert('Success', 'All data has been deleted');
        },
      },
    ]);
  };

  return (
    <SafeArea>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={typography.h2}>{t('settings.title')}</Text>
        </View>

        <View style={styles.section}>
          <Text style={typography.h4}>{t('settings.language')}</Text>
          <View style={styles.languageButtons}>
            <TouchableOpacity
              style={[
                styles.languageButton,
                settings.language === 'en' && styles.languageButtonActive,
              ]}
              onPress={() => handleLanguageChange('en')}>
              <Text
                style={[
                  typography.body,
                  settings.language === 'en' && { color: colors.dark.bg },
                ]}>
                English
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.languageButton,
                settings.language === 'id' && styles.languageButtonActive,
              ]}
              onPress={() => handleLanguageChange('id')}>
              <Text
                style={[
                  typography.body,
                  settings.language === 'id' && { color: colors.dark.bg },
                ]}>
                Bahasa Indonesia
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={typography.h4}>{t('settings.focusSettings')}</Text>
          <SettingRow
            label={t('settings.workMinutes')}
            value={String(settings.pomodoroWork)}
            onDecrease={() =>
              handleSettingChange('pomodoroWork', Math.max(5, settings.pomodoroWork - 5))
            }
            onIncrease={() =>
              handleSettingChange('pomodoroWork', Math.min(90, settings.pomodoroWork + 5))
            }
          />
          <SettingRow
            label={t('settings.breakMinutes')}
            value={String(settings.pomodoroBreak)}
            onDecrease={() =>
              handleSettingChange('pomodoroBreak', Math.max(1, settings.pomodoroBreak - 1))
            }
            onIncrease={() =>
              handleSettingChange('pomodoroBreak', Math.min(30, settings.pomodoroBreak + 1))
            }
          />
        </View>

        <View style={styles.section}>
          <Text style={typography.h4}>{t('settings.soundHaptics')}</Text>
          <SettingToggle
            label={t('settings.soundEnabled')}
            value={settings.soundEnabled}
            onToggle={() =>
              handleSettingChange('soundEnabled', !settings.soundEnabled)
            }
          />
          <SettingToggle
            label={t('settings.hapticsEnabled')}
            value={settings.hapticsEnabled}
            onToggle={() =>
              handleSettingChange('hapticsEnabled', !settings.hapticsEnabled)
            }
          />
        </View>

        <View style={styles.section}>
          <Text style={typography.h4}>{t('settings.personalMantra')}</Text>
          <TextInput
            style={styles.mantraInput}
            placeholder={t('settings.mantraPlaceholder')}
            placeholderTextColor={colors.dark.textTertiary}
            value={mantra}
            onChangeText={setMantra}
            multiline
            maxLength={100}
          />
          <Button
            title={t('common.save')}
            onPress={handleSaveMantra}
            size="small"
          />
        </View>

        <View style={styles.section}>
          <Button
            title={t('settings.export')}
            onPress={handleExport}
            variant="secondary"
            size="large"
          />
          <Button
            title={t('settings.delete')}
            onPress={handleDeleteAll}
            variant="ghost"
            size="large"
            style={styles.deleteButton}
          />
        </View>

        <View style={styles.aboutSection}>
          <Text style={typography.h4}>{t('settings.about')}</Text>
          <Text style={typography.bodySecondary}>{t('settings.version')}</Text>
          <Text style={typography.caption}>© 2025 ZenFlow Labs</Text>
          <Text style={[typography.caption, { marginTop: 8 }]}>
            zenflowlabs.netlify.app
          </Text>
        </View>
      </ScrollView>
      <Watermark />
    </SafeArea>
  );
}

function SettingRow({
  label,
  value,
  onDecrease,
  onIncrease,
}: {
  label: string;
  value: string;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  return (
    <View style={styles.settingRow}>
      <Text style={typography.body}>{label}</Text>
      <View style={styles.settingControls}>
        <TouchableOpacity onPress={onDecrease} style={styles.controlButton}>
          <Text style={typography.h4}>−</Text>
        </TouchableOpacity>
        <Text style={[typography.h4, { minWidth: 30, textAlign: 'center' }]}>
          {value}
        </Text>
        <TouchableOpacity onPress={onIncrease} style={styles.controlButton}>
          <Text style={typography.h4}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function SettingToggle({
  label,
  value,
  onToggle,
}: {
  label: string;
  value: boolean;
  onToggle: () => void;
}) {
  return (
    <View style={styles.settingToggle}>
      <Text style={typography.body}>{label}</Text>
      <Switch value={value} onValueChange={onToggle} />
    </View>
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
    marginBottom: 24,
    gap: 12,
  },
  languageButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  languageButton: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: colors.dark.surface2,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.dark.surface3,
  },
  languageButtonActive: {
    backgroundColor: colors.accent.primary,
    borderColor: colors.accent.primary,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: colors.dark.surface2,
    borderRadius: 8,
  },
  settingControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  controlButton: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: colors.dark.surface3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: colors.dark.surface2,
    borderRadius: 8,
  },
  mantraInput: {
    backgroundColor: colors.dark.surface2,
    color: colors.dark.text,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.dark.surface3,
    fontSize: 14,
    lineHeight: 20,
  },
  deleteButton: {
    borderColor: colors.accent.error,
  },
  aboutSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.dark.surface2,
  },
});
