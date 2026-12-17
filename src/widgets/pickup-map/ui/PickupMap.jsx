import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, MapIcon } from 'lucide-react';
import { YANDEX_MAPS_KEY } from '@/shared/config';
import { pickupPoints, useLocationStore, getPointName } from '@/entities/location';
import { Button } from '@/shared/ui';
import YandexMap from './YandexMap.jsx';
import OsmMap from './OsmMap.jsx';

export default function PickupMap() {
  const { t } = useTranslation();
  const { selectedPoint, foundAddress, selectPoint } = useLocationStore();
  const [provider, setProvider] = useState(YANDEX_MAPS_KEY ? 'yandex' : 'osm');
  const MapComponent = provider === 'yandex' ? YandexMap : OsmMap;

  return (
    <>
      <div className="map-toolbar">
        <strong><MapIcon size={18} aria-hidden="true" /> {t(provider === 'yandex' ? 'map.yandex' : 'map.osm')}</strong>
        {YANDEX_MAPS_KEY && (
          <div className="map-provider-buttons">
            <Button variant={provider === 'yandex' ? 'primary' : 'secondary'} onClick={() => setProvider('yandex')}>{t('map.useYandex')}</Button>
            <Button variant={provider === 'osm' ? 'primary' : 'secondary'} onClick={() => setProvider('osm')}>{t('map.useOsm')}</Button>
          </div>
        )}
      </div>

      {!YANDEX_MAPS_KEY && (
        <p className="notice">
          {t('map.noKey')}{' '}
          <a href="https://yandex.ru/dev/jsapi-v2-1/doc/ru/" target="_blank" rel="noreferrer">{t('map.getKey')}</a>
        </p>
      )}

      <div className="map-layout">
        <div className="pickup-list">
          {pickupPoints.map((point) => (
            <Button key={point.id} icon={MapPin} variant={point.id === selectedPoint?.id ? 'primary' : 'secondary'} onClick={() => selectPoint(point)}>
              {getPointName(point, t)}
            </Button>
          ))}
          {foundAddress && (
            <Button icon={MapPin} variant={selectedPoint?.id === 'address' ? 'primary' : 'secondary'} onClick={() => selectPoint(foundAddress)}>
              {foundAddress.label}
            </Button>
          )}
          {selectedPoint && <p className="muted" aria-live="polite">{t('map.selected', { name: getPointName(selectedPoint, t) })}</p>}
        </div>
        <div className="map-wrapper">
          <MapComponent points={pickupPoints} selectedPoint={selectedPoint} foundAddress={foundAddress} onSelect={selectPoint} />
        </div>
      </div>
    </>
  );
}
