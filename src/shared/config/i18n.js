import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ru from '../locales/ru.json';
import en from '../locales/en.json';

let language = 'ru';
try {
  if (localStorage.getItem('language') === 'en') language = 'en';
} catch {
  // При недоступном localStorage используется русский язык.
}

i18n.use(initReactI18next).init({
  resources: { ru: { translation: ru }, en: { translation: en } },
  lng: language,
  fallbackLng: 'en',
  supportedLngs: ['ru', 'en'],
  interpolation: { escapeValue: false },
});

export default i18n;
