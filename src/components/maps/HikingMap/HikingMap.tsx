
import { useEffect } from 'react';

import {
  MapContainer,
  TileLayer,
  Polyline,
  CircleMarker,
  useMap
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';
import styles from './HikingMap.module.scss';

interface Coordinate {
  latitude: number;
  longitude: number;
  altitude: number | null;
  accuracy: number;
  timestamp: number;
}

interface HikingMapProps {
  coordinates: Coordinate[];
}

const DEFAULT_CENTER: [number, number] = [4.5709, -74.2973];

const MapUpdater: React.FC<{
  center: [number, number];
}> = ({ center }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(center, map.getZoom(), {
      animate: true
    });

    // Corregir el tamaño del mapa dentro de Ionic
    const invalidate = () => {
      map.invalidateSize({ pan: false });
    };

    const frame = requestAnimationFrame(invalidate);
    const timeout = window.setTimeout(invalidate, 400);

    const observer = new ResizeObserver(() => {
      invalidate();
    });

    observer.observe(map.getContainer());

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      observer.disconnect();
    };
  }, [center, map]);

  return null;
};

const HikingMap: React.FC<HikingMapProps> = ({
  coordinates
}) => {
  const positions: [number, number][] = coordinates.map(
    (coordinate) => [
      coordinate.latitude,
      coordinate.longitude
    ]
  );

  const currentPosition =
    positions.length > 0
      ? positions[positions.length - 1]
      : DEFAULT_CENTER;

  return (
    <div className={styles.mapWrapper}>
      <MapContainer
        center={DEFAULT_CENTER}
        zoom={6}
        minZoom={3}
        maxZoom={19}
        scrollWheelZoom={true}
        className={styles.map}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
          keepBuffer={4}
          updateWhenIdle={true}
        />

        <MapUpdater center={currentPosition} />

        {/* Recorrido realizado */}
        {positions.length > 1 && (
          <Polyline
            positions={positions}
            pathOptions={{
              color: '#A8C69A',
              weight: 5,
              opacity: 0.9
            }}
          />
        )}

        {/* Punto de inicio */}
        {positions.length > 0 && (
          <CircleMarker
            center={positions[0]}
            radius={7}
            pathOptions={{
              color: '#FFFFFF',
              weight: 2,
              fillColor: '#D69B54',
              fillOpacity: 1
            }}
          />
        )}

        {/* Posición actual */}
        {positions.length > 0 && (
          <CircleMarker
            center={currentPosition}
            radius={9}
            pathOptions={{
              color: '#FFFFFF',
              weight: 3,
              fillColor: '#4B8F67',
              fillOpacity: 1
            }}
          />
        )}

      </MapContainer>

      {positions.length === 0 && (
        <div className={styles.mapHint}>
          Esperando tu ubicación GPS...
        </div>
      )}
    </div>
  );
};

export default HikingMap;
