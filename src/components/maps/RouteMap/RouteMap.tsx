
import { useEffect } from 'react';

import {
  MapContainer,
  TileLayer,
  Polyline,
  CircleMarker,
  useMap
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';
import styles from './RouteMap.module.scss';

export interface RouteCoordinate {
  latitude: number;
  longitude: number;
}

interface RouteMapProps {
  coordinates: RouteCoordinate[];
}

const MapBounds: React.FC<{ coordinates: RouteCoordinate[] }> = ({
  coordinates
}) => {
  const map = useMap();

  useEffect(() => {
    if (coordinates.length > 0) {
      const bounds = coordinates.map(
        (point) => [point.latitude, point.longitude] as [number, number]
      );

      map.fitBounds(bounds, {
        padding: [30, 30]
      });

      setTimeout(() => map.invalidateSize(), 200);
    }
  }, [coordinates, map]);

  return null;
};

const RouteMap: React.FC<RouteMapProps> = ({ coordinates }) => {
  const positions: [number, number][] = coordinates.map((point) => [
    point.latitude,
    point.longitude
  ]);

  if (positions.length < 2) {
    return <p>No hay un trazado disponible para esta ruta.</p>;
  }

  return (
    <div className={styles.mapWrapper}>
      <MapContainer
        center={positions[0]}
        zoom={14}
        scrollWheelZoom
        className={styles.map}
      >
        <TileLayer
          attribution='Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, map style: <a href="https://opentopomap.org">OpenTopoMap</a>'
          url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
          maxZoom={17}
        />

        <MapBounds coordinates={coordinates} />

        <Polyline
          positions={positions}
          pathOptions={{
            color: '#4B8F67',
            weight: 5,
            opacity: 0.95
          }}
        />

        {/* Punto de inicio */}
        <CircleMarker
          center={positions[0]}
          radius={8}
          pathOptions={{
            color: '#FFFFFF',
            weight: 3,
            fillColor: '#D69B54',
            fillOpacity: 1
          }}
        />

        {/* Punto final */}
        <CircleMarker
          center={positions[positions.length - 1]}
          radius={8}
          pathOptions={{
            color: '#FFFFFF',
            weight: 3,
            fillColor: '#4B8F67',
            fillOpacity: 1
          }}
        />
      </MapContainer>

      <div className={styles.mapLegend}>
        <span>
          <i className={styles.startDot} />
          Inicio
        </span>

        <span>
          <i className={styles.endDot} />
          Cima
        </span>
      </div>
    </div>
  );
};

export default RouteMap;
