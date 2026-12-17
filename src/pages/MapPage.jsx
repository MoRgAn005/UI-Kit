import { useState } from 'react';
import Map from '../components/Map.jsx';
import Button from '../components/Button.jsx';

const points = [
  { id: 1, name: 'Пункт выдачи №1 — Центр', coords: [55.0308, 82.9204] },
  { id: 2, name: 'Пункт выдачи №2 — Север', coords: [55.0661, 82.9351] },
  { id: 3, name: 'Пункт выдачи №3 — Левый берег', coords: [54.9897, 82.9029] },
];

export default function MapPage() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <>
      <h1>Пункты выдачи</h1>
      <p className="muted">Учебные точки на карте Новосибирска.</p>
      <div className="map-layout">
        <div className="pickup-list">
          {points.map((point) => (
            <Button
              key={point.id}
              variant={point.id === selectedId ? 'primary' : 'secondary'}
              onClick={() => setSelectedId(point.id)}
            >
              {point.name}
            </Button>
          ))}
        </div>
        <div className="map-wrapper">
          <Map points={points} selectedId={selectedId} onSelect={setSelectedId} />
        </div>
      </div>
    </>
  );
}
