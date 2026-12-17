import { getJson } from '@/shared/api/client.js';
import { YANDEX_GEOCODER_KEY } from '@/shared/config';

// Официальный HTTP Геокодер Яндекса: преобразует адрес в координаты.
export async function geocodeAddress(address, language, signal) {
  const params = new URLSearchParams({
    apikey: YANDEX_GEOCODER_KEY,
    geocode: address,
    lang: language === 'ru' ? 'ru_RU' : 'en_RU',
    format: 'json',
    results: '1',
  });

  const data = await getJson('https://geocode-maps.yandex.ru/v1/?' + params, signal);
  const object = data.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject;
  if (!object) return null;

  // Геокодер возвращает долготу, затем широту. Карта 2.1 принимает [широта, долгота].
  const [longitude, latitude] = object.Point.pos.split(' ').map(Number);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) throw new Error('Invalid coordinates');

  return {
    id: 'address',
    label: object.metaDataProperty?.GeocoderMetaData?.text || object.name || address,
    coords: [latitude, longitude],
  };
}
