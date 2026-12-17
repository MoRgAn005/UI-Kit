import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { YANDEX_MAPS_KEY } from '@/shared/config';
import { loadYandexMaps } from '@/shared/api/yandexMaps.js';
import { getPointName } from '@/entities/location';

export default function YandexMap({ points, selectedPoint, foundAddress, onSelect }) {
  const { t, i18n } = useTranslation();
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const apiRef = useRef(null);
  const markersRef = useRef({});
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    let instance;
    setReady(false);
    setError(false);

    loadYandexMaps(YANDEX_MAPS_KEY, i18n.language).then((maps) => {
      if (!active) return;

      apiRef.current = maps;
      instance = new maps.Map(containerRef.current, {
        center: [55.034, 82.92],
        zoom: 12,
        controls: ['zoomControl', 'fullscreenControl'],
      });

      mapRef.current = instance;

      points.forEach((point) => {
        const marker = new maps.Placemark(point.coords, {
          iconCaption: getPointName(point, t),
          balloonContent: getPointName(point, t),
        }, { preset: 'islands#blueDotIconWithCaption' });
        marker.events.add('click', () => onSelect(point));
        instance.geoObjects.add(marker);
        markersRef.current[point.id] = marker;
      });

      setReady(true);
    }).catch(() => {
      if (active) setError(true);
    });

    return () => {
      active = false;
      instance?.destroy();
      mapRef.current = null;
      apiRef.current = null;
      markersRef.current = {};
    };
  }, [points, onSelect, i18n.language, t]);

  useEffect(() => {
    if (!ready || !foundAddress || !mapRef.current) return;
    const instance = mapRef.current;
    const marker = new apiRef.current.Placemark(foundAddress.coords, {}, {
      preset: 'islands#redIcon',
    });
    marker.events.add('click', () => onSelect(foundAddress));
    instance.geoObjects.add(marker);
    markersRef.current.address = marker;
    return () => {
      if (mapRef.current === instance) instance.geoObjects.remove(marker);
      delete markersRef.current.address;
    };
  }, [foundAddress, ready, onSelect]);

  useEffect(() => {
    if (!ready || !selectedPoint || !mapRef.current) return;
    mapRef.current.setCenter(selectedPoint.coords, 15, { duration: 250 });
    if (selectedPoint.id !== 'address') markersRef.current[selectedPoint.id]?.balloon.open();
  }, [selectedPoint, ready]);

  return (
    <>
      {!ready && !error && <p className="muted" role="status">{t('map.loading')}</p>}
      <div className="map" ref={containerRef} aria-label={t('map.label')} />
      {error && <p className="input-error" role="alert">{t('map.error')}</p>}
    </>
  );
}
