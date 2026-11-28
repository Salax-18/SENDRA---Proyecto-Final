
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';

import { db } from '../firebase/config';

export interface HikeCoordinate {
  latitude: number;
  longitude: number;
  altitude: number | null;
  accuracy: number;
  timestamp: number;
}

export interface Hike {
  id: string;
  routeId: number;
  routeName: string;
  distanceKm: number;
    location?: string;
  durationSeconds: number;
  elevationGainM: number | null;
  coordinates: HikeCoordinate[];
  completedAt: Date | null;
}

interface SaveHikeData {
  routeId: number;
  routeName: string;
  distanceKm: number;
    location?: string;
  durationSeconds: number;
  elevationGainM?: number | null;
  coordinates: HikeCoordinate[];
}

// Guardar una caminata
export const saveHike = async (
  userId: string,
  hikeData: SaveHikeData
): Promise<string> => {
  const hikesRef = collection(db, 'users', userId, 'hikes');

  const docRef = await addDoc(hikesRef, {
    ...hikeData,
    elevationGainM: hikeData.elevationGainM ?? null,
    completedAt: serverTimestamp()
  });

  return docRef.id;
};

// Consultar las caminatas del usuario
export const getUserHikes = async (
  userId: string
): Promise<Hike[]> => {
  const hikesRef = collection(db, 'users', userId, 'hikes');

  const hikesQuery = query(
    hikesRef,
    orderBy('completedAt', 'desc')
  );

  const snapshot = await getDocs(hikesQuery);

  return snapshot.docs.map((document) => {
    const data = document.data();

    return {
      id: document.id,
      routeId: data.routeId,
      routeName: data.routeName,
      distanceKm: data.distanceKm,
      location: data.location ?? '',
      durationSeconds: data.durationSeconds,
      elevationGainM: data.elevationGainM ?? null,
      coordinates: data.coordinates ?? [],
      completedAt:
        data.completedAt instanceof Timestamp
          ? data.completedAt.toDate()
          : null
    };
  });
};

// Eliminar una caminata específica
export const deleteHike = async (
  userId: string,
  hikeId: string
): Promise<void> => {
  const hikeRef = doc(
    db,
    'users',
    userId,
    'hikes',
    hikeId
  );

  await deleteDoc(hikeRef);
};
