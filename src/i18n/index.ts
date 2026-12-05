import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en.json';
import ta from './locales/ta.json';
import hi from './locales/hi.json';

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'hi', label: 'हिन्दी' },
] as const;

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en }, ta: { translation: ta }, hi: { translation: hi } },
    fallbackLng: 'en',
    supportedLngs: ['en', 'ta', 'hi'],
    interpolation: { escapeValue: false },
    detection: { order: ['localStorage', 'navigator'], lookupLocalStorage: 'bruttforce_lang', caches: ['localStorage'] },
  });

const syncLang = (lng: string) => { document.documentElement.lang = lng.split('-')[0]; };
syncLang(i18n.language || 'en');
i18n.on('languageChanged', syncLang);

export default i18n;
