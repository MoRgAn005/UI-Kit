export { default as i18n } from './i18n.js';
export const YANDEX_MAPS_KEY = import.meta.env.VITE_YANDEX_MAPS_KEY?.trim() || '';
export const YANDEX_GEOCODER_KEY = import.meta.env.VITE_YANDEX_GEOCODER_KEY?.trim() || YANDEX_MAPS_KEY;
