
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';

import { db } from '../firebase/config';

// Estructura de un comentario
export interface RouteComment {
  id: string;
  authorId: string;
  authorName: string;
  text: string;
  createdAt: Date | null;
}

// Publicar un comentario
export const addRouteComment = async (
  routeId: number | string,
  authorId: string,
  authorName: string,
  text: string
): Promise<void> => {
  const cleanText = text.trim();

  if (!cleanText) {
    throw new Error('El comentario no puede estar vacío.');
  }

  if (cleanText.length > 500) {
    throw new Error('El comentario no puede superar los 500 caracteres.');
  }

  const commentsRef = collection(
    db,
    'routes',
    String(routeId),
    'comments'
  );

  await addDoc(commentsRef, {
    authorId,
    authorName,
    text: cleanText,
    createdAt: serverTimestamp()
  });
};

// Escuchar comentarios en tiempo real
export const subscribeToRouteComments = (
  routeId: number | string,
  onCommentsChange: (comments: RouteComment[]) => void,
  onError?: (error: Error) => void
): (() => void) => {
  const commentsRef = collection(
    db,
    'routes',
    String(routeId),
    'comments'
  );

  const commentsQuery = query(
    commentsRef,
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(
    commentsQuery,
    (snapshot) => {
      const comments: RouteComment[] = snapshot.docs.map((item) => {
        const data = item.data();

        return {
          id: item.id,
          authorId: data.authorId,
          authorName: data.authorName,
          text: data.text,
          createdAt:
            data.createdAt instanceof Timestamp
              ? data.createdAt.toDate()
              : null
        };
      });

      onCommentsChange(comments);
    },
    (error) => {
      console.error('Error al escuchar comentarios:', error);
      onError?.(error);
    }
  );
};

// Eliminar un comentario
export const deleteRouteComment = async (
  routeId: number | string,
  commentId: string
): Promise<void> => {
  const commentRef = doc(
    db,
    'routes',
    String(routeId),
    'comments',
    commentId
  );

  await deleteDoc(commentRef);
};
