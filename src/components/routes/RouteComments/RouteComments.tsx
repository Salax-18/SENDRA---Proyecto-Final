
import { useEffect, useState } from 'react';

import {
  IonButton,
  IonIcon,
  IonSpinner,
  IonTextarea
} from '@ionic/react';

import {
  chatbubbleEllipsesOutline,
  sendOutline,
  trashOutline
} from 'ionicons/icons';

import { useAuth } from '../../../context/AuthContext';

import {
  addRouteComment,
  deleteRouteComment,
  subscribeToRouteComments,
  type RouteComment
} from '../../../services/commentService';

import styles from './RouteComments.module.scss';

interface RouteCommentsProps {
  routeId: number;
}

const RouteComments: React.FC<RouteCommentsProps> = ({ routeId }) => {
  const { user } = useAuth();

  const [comments, setComments] = useState<RouteComment[]>([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  // Escuchar comentarios en tiempo real
  useEffect(() => {
    setLoading(true);

    const unsubscribe = subscribeToRouteComments(
      routeId,
      (newComments) => {
        setComments(newComments);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError('No fue posible cargar los comentarios.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [routeId]);

  // Publicar comentario
  const handleSubmit = async () => {
    if (!user || !commentText.trim()) return;

    setSending(true);
    setError('');

    try {
      const authorName =
        user.displayName ||
        user.email?.split('@')[0] ||
        'Senderista';

      await addRouteComment(
        routeId,
        user.uid,
        authorName,
        commentText
      );

      setCommentText('');
    } catch (err) {
      console.error(err);
      setError('No fue posible publicar tu comentario.');
    } finally {
      setSending(false);
    }
  };

  // Eliminar comentario propio
  const handleDelete = async (commentId: string) => {
    try {
      await deleteRouteComment(routeId, commentId);
    } catch (err) {
      console.error(err);
      setError('No fue posible eliminar el comentario.');
    }
  };

  const formatDate = (date: Date | null) => {
    if (!date) return 'Enviando...';

    return new Intl.DateTimeFormat('es-CO', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(date);
  };

  return (
    <section className={styles.container}>

      <div className={styles.heading}>
        <div className={styles.headingIcon}>
          <IonIcon icon={chatbubbleEllipsesOutline} />
        </div>

        <div>
          <h2>Experiencias de senderistas</h2>
          <p>Comparte tus experiencias y recomendaciones.</p>
        </div>
      </div>

      {/* FORMULARIO */}
      {user ? (
        <div className={styles.form}>
          <IonTextarea
            value={commentText}
            onIonInput={(event) =>
              setCommentText(event.detail.value || '')
            }
            placeholder="Comparte tu experiencia en esta ruta..."
            maxlength={500}
            rows={3}
            autoGrow
            className={styles.textarea}
          />

          <div className={styles.formFooter}>
            <span>{commentText.length}/500</span>

            <IonButton
              onClick={handleSubmit}
              disabled={!commentText.trim() || sending}
            >
              {sending ? (
                <IonSpinner name="crescent" />
              ) : (
                <>
                  Publicar
                  <IonIcon slot="end" icon={sendOutline} />
                </>
              )}
            </IonButton>
          </div>
        </div>
      ) : (
        <div className={styles.loginMessage}>
          <p>¿Has recorrido esta ruta?</p>
          <span>Inicia sesión para compartir tu experiencia.</span>
        </div>
      )}

      {error && (
        <p className={styles.error}>{error}</p>
      )}

      {/* LISTA DE COMENTARIOS */}
      <div className={styles.commentList}>

        {loading ? (
          <div className={styles.loading}>
            <IonSpinner name="crescent" />
            <span>Cargando experiencias...</span>
          </div>
        ) : comments.length === 0 ? (
          <div className={styles.empty}>
            <IonIcon icon={chatbubbleEllipsesOutline} />
            <p>Aún no hay comentarios.</p>
            <span>¡Sé el primero en compartir tu experiencia!</span>
          </div>
        ) : (
          comments.map((comment) => (
            <article
              key={comment.id}
              className={styles.comment}
            >
              <div className={styles.avatar}>
                {comment.authorName.charAt(0).toUpperCase()}
              </div>

              <div className={styles.commentBody}>
                <div className={styles.commentHeader}>
                  <strong>{comment.authorName}</strong>
                  <span>{formatDate(comment.createdAt)}</span>
                </div>

                <p>{comment.text}</p>

                {user?.uid === comment.authorId && (
                  <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={() => handleDelete(comment.id)}
                  >
                    <IonIcon icon={trashOutline} />
                    Eliminar
                  </button>
                )}
              </div>
            </article>
          ))
        )}

      </div>
    </section>
  );
};

export default RouteComments;
