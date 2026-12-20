import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { YandexMap } from '@/shared/ui';
import { AddressSearch } from '@/features/address-search';

const CENTER = [55.0308, 82.9204];
const MAP_KEY = import.meta.env.VITE_YANDEX_MAPS_KEY || '';
const GEOCODER_KEY = import.meta.env.VITE_YANDEX_GEOCODER_KEY || MAP_KEY;

export default function MapPage() {
  const { t, i18n } = useTranslation();
  const [result, setResult] = useState(null);

  return (
    <>
      <h1>{t('mapLabel')}</h1>
      <AddressSearch apiKey={MAP_KEY ? GEOCODER_KEY : ''} onFound={setResult} />
      {result && <p>{t('found', { address: result.address })}</p>}
      <YandexMap
        apiKey={MAP_KEY}
        language={i18n.language}
        center={CENTER}
        position={result?.position}
        messages={{ noKey: t('geocoderKey'), loading: t('loading'), error: t('mapError'), label: t('mapLabel') }}
      />
    </>
  );
}
