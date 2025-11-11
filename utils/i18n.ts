import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import resources from '@/i18n/resources.json';
import { storage } from './storage';

let isInitialized = false;

export const initI18n = async () => {
  if (isInitialized) return;

  const settings = await storage.getSettings();

  i18next.use(initReactI18next).init({
    resources,
    lng: settings.language,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

  isInitialized = true;
};

export const changeLanguage = async (lang: 'en' | 'id') => {
  await i18next.changeLanguage(lang);
  await storage.updateSettings({ language: lang });
};

export default i18next;
