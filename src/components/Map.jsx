import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function Map({ points, selectedId, onSelect }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});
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
      const icon = L.divIcon({
        className: 'map-pin',
        html: String(point.id),
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker(point.coords, { icon, title: point.name })
        .addTo(map)
        .bindPopup(point.name);

      marker.on('click', () => onSelect(point.id));
      markersRef.current[point.id] = marker;
    });

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, [points, onSelect]);

  useEffect(() => {
    const point = points.find((point) => point.id === selectedId);
    if (point && mapRef.current) {
      mapRef.current.setView(point.coords, 14);
      markersRef.current[point.id]?.openPopup();
    }
  }, [selectedId, points]);

  return (
    <>
      <div className="map" ref={containerRef} aria-label="Карта пунктов выдачи" />
      {tileError && <p className="muted">Часть карты не загрузилась. Проверь подключение к интернету.</p>}
    </>
  );
}
