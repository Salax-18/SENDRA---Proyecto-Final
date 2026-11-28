
import { useCallback, useEffect, useRef, useState } from 'react';

import {
  Geolocation,
  type Position
} from '@capacitor/geolocation';

interface Coordinates {
  latitude: number;
  longitude: number;
  altitude: number | null;
  accuracy: number;
  timestamp: number;
}

interface GpsTrackingState {
  coordinates: Coordinates[];
  distance: number;
  isTracking: boolean;
  isPaused: boolean;
  error: string | null;
}

const initialState: GpsTrackingState = {
  coordinates: [],
  distance: 0,
  isTracking: false,
  isPaused: false,
  error: null
};

// Calcular distancia entre dos coordenadas usando Haversine
const calculateDistance = (
  pointA: Coordinates,
  pointB: Coordinates
): number => {
  const earthRadius = 6371000;

  const toRadians = (degrees: number) =>
    (degrees * Math.PI) / 180;

  const latitudeDifference = toRadians(
    pointB.latitude - pointA.latitude
  );

  const longitudeDifference = toRadians(
    pointB.longitude - pointA.longitude
  );

  const a =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(toRadians(pointA.latitude)) *
      Math.cos(toRadians(pointB.latitude)) *
      Math.sin(longitudeDifference / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadius * c;
};

const useGpsTracking = () => {
  const [tracking, setTracking] =
    useState<GpsTrackingState>(initialState);

  const watchIdRef = useRef<string | null>(null);
  const lastPositionRef = useRef<Coordinates | null>(null);
  const distanceRef = useRef(0);
  const startingRef = useRef(false);

  // Registrar nuevas posiciones GPS
  const handlePosition = useCallback((position: Position) => {
    const newCoordinates: Coordinates = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      altitude: position.coords.altitude,
      accuracy: position.coords.accuracy,
      timestamp: position.timestamp
    };
    console.log('Ubicación recibida:', newCoordinates);
    console.log('Precisión GPS:', newCoordinates.accuracy, 'metros');

    // Ignorar posiciones con precisión muy baja
    if (newCoordinates.accuracy > 150) return;

    if (lastPositionRef.current) {
      const segmentDistance = calculateDistance(
        lastPositionRef.current,
        newCoordinates
      );

      // Evitar sumar saltos GPS anormales
      if (segmentDistance <= 100) {
        distanceRef.current += segmentDistance;
      }
    }

    lastPositionRef.current = newCoordinates;

    setTracking((previous) => ({
      ...previous,
      coordinates: [
        ...previous.coordinates,
        newCoordinates
      ],
      distance: distanceRef.current,
      error: null
    }));
  }, []);

  // Iniciar seguimiento GPS
  const startTracking = useCallback(async () => {
    if (watchIdRef.current || startingRef.current) return;

    startingRef.current = true;

    try {
      setTracking((previous) => ({
        ...previous,
        error: null
      }));

      const watchId = await Geolocation.watchPosition(
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 1000
        },
        (position, error) => {
          if (error) {
            setTracking((previous) => ({
              ...previous,
              error: error.message
            }));
            return;
          }

          if (position) {
            handlePosition(position);
          }
        }
      );

      watchIdRef.current = watchId;

      setTracking((previous) => ({
        ...previous,
        isTracking: true,
        isPaused: false
      }));

    } catch (error) {
      console.error('Error al iniciar GPS:', error);

      setTracking((previous) => ({
        ...previous,
        error:
          error instanceof Error
            ? error.message
            : 'No se pudo iniciar el GPS.',
        isTracking: false
      }));

    } finally {
      startingRef.current = false;
    }
  }, [handlePosition]);

  // Pausar seguimiento
  const pauseTracking = useCallback(async () => {
    if (!watchIdRef.current) return;

    try {
      await Geolocation.clearWatch({
        id: watchIdRef.current
      });

      watchIdRef.current = null;
      lastPositionRef.current = null;

      setTracking((previous) => ({
        ...previous,
        isTracking: false,
        isPaused: true
      }));

    } catch (error) {
      console.error('Error al pausar GPS:', error);
    }
  }, []);

  // Reanudar seguimiento
  const resumeTracking = useCallback(async () => {
    if (!tracking.isPaused) return;

    await startTracking();
  }, [tracking.isPaused, startTracking]);

  // Finalizar seguimiento y conservar los datos
  const stopTracking = useCallback(async () => {
    if (watchIdRef.current) {
      try {
        await Geolocation.clearWatch({
          id: watchIdRef.current
        });
      } catch (error) {
        console.error('Error al finalizar GPS:', error);
      }
    }

    watchIdRef.current = null;
    lastPositionRef.current = null;

    setTracking((previous) => ({
      ...previous,
      isTracking: false,
      isPaused: false
    }));
  }, []);

  // Reiniciar datos para una nueva caminata
  const resetTracking = useCallback(() => {
    if (watchIdRef.current) return;

    distanceRef.current = 0;
    lastPositionRef.current = null;

    setTracking(initialState);
  }, []);

  // Limpiar seguimiento al desmontar el componente
  useEffect(() => {
    return () => {
      if (watchIdRef.current) {
        void Geolocation.clearWatch({
          id: watchIdRef.current
        });
      }
    };
  }, []);

  return {
    ...tracking,
    startTracking,
    pauseTracking,
    resumeTracking,
    stopTracking,
    resetTracking
  };
};

export default useGpsTracking;
