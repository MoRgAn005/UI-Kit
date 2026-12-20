import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Search } from 'lucide-react';
import { Button, Input, Form } from '@/shared/ui';

export default function AddressSearch({ apiKey, onFound }) {
  const { t, i18n } = useTranslation();
  const [address, setAddress] = useState('');
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!request || !apiKey) return;

    const controller = new AbortController();
    setLoading(true);
    setError('');

    const params = new URLSearchParams({
      apikey: apiKey,
      geocode: request.address,
      format: 'json',
      lang: i18n.language === 'ru' ? 'ru_RU' : 'en_RU',
      results: '1',
    });

    // Геокодер возвращает координаты введённого адреса.
    fetch('https://geocode-maps.yandex.ru/v1/?' + params, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then((data) => {
        if (controller.signal.aborted) return;
        const object = data.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject;
        if (!object) {
          setError('addressNotFound');
          return;
        }

        // Ответ Геокодера: долгота, широта. Карта: широта, долгота.
        const [lon, lat] = object.Point.pos.trim().split(/\s+/).map(Number);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) throw new Error('Invalid coordinates');

        onFound({
          position: [lat, lon],
          address: object.metaDataProperty?.GeocoderMetaData?.text || object.name || request.address,
        });
      })
      .catch(() => {
        if (!controller.signal.aborted) setError('addressError');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [request, apiKey, i18n.language, onFound]);

  function submit() {
    if (!address.trim()) {
      setError('addressRequired');
      return;
    }
    setRequest({ address: address.trim() });
  }

  return (
    <Form onSubmit={submit}>
      <Input id="address" label={t('address')} icon={MapPin} placeholder={t('addressPlaceholder')}
        value={address} disabled={!apiKey} error={error ? t(error) : undefined}
        onChange={(event) => { setAddress(event.target.value); setError(''); }} />
      <Button type="submit" icon={Search} loading={loading} disabled={!apiKey}>{t('findAddress')}</Button>
    </Form>
  );
}
