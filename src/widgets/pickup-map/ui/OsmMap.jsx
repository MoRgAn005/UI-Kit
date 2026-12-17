import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getPointName } from '@/entities/location';

export default function OsmMap({ points, selectedPoint, foundAddress, onSelect }) {
  const { t } = useTranslation();
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});
  const [ready, setReady] = useState(false);
  const [tileError, setTileError] = useState(false);

  useEffect(() => {
    const map = L.map(containerRef.current).setView([55.034, 82.92], 12);
    mapRef.current = map;

    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    });

    tiles.on('tileerror', () => setTileError(true));
    tiles.addTo(map);

    points.forEach((point) => {
      const icon = L.divIcon({ className: 'map-pin', html: String(point.id), iconSize: [32, 32], iconAnchor: [16, 16] });
      const marker = L.marker(point.coords, { icon, title: getPointName(point, t) })
        .addTo(map).bindPopup(getPointName(point, t));
      marker.on('click', () => onSelect(point));
      markersRef.current[point.id] = marker;
    });

    setReady(true);

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, [points, onSelect, t]);

  useEffect(() => {
    if (!ready || !foundAddress || !mapRef.current) return;
    const instance = mapRef.current;
    const icon = L.divIcon({ className: 'map-pin map-pin--address', html: '•', iconSize: [32, 32], iconAnchor: [16, 16] });
    // Адрес из внешнего API выводим как текст, не HTML.
    const element = document.createElement('span');
    element.textContent = foundAddress.label;
    const marker = L.marker(foundAddress.coords, { icon }).addTo(instance).bindPopup(element);
    marker.on('click', () => onSelect(foundAddress));
    markersRef.current.address = marker;

    return () => {
      if (mapRef.current === instance) instance.removeLayer(marker);
      delete markersRef.current.address;
    };
  }, [foundAddress, ready, onSelect, t]);

  useEffect(() => {
    if (!ready || !selectedPoint || !mapRef.current) return;
    mapRef.current.setView(selectedPoint.coords, 15);
    markersRef.current[selectedPoint.id]?.openPopup();
  }, [selectedPoint, ready, t]);

  return (
    <>
      <div className="map" ref={containerRef} aria-label={t('map.label')} />
      {tileError && <p className="muted">{t('map.tileError')}</p>}
    </>
  );
}
