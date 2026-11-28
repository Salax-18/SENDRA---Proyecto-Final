
import { useEffect, useState } from 'react';

import {
  IonContent,
  IonIcon,
  IonPage
} from '@ionic/react';

import {
  arrowBackOutline,
  footstepsOutline,
  trendingUpOutline,
  pauseOutline,
  playOutline,
  stopOutline,
  timeOutline,
  alertCircleOutline,
  cameraOutline,
  imagesOutline,
  closeCircleOutline
} from 'ionicons/icons';

import { Camera } from '@capacitor/camera';

import { useNavigate, useParams } from 'react-router-dom';

import { routes } from '../../data/routes';
import useGpsTracking from '../../hooks/useGpsTracking';
import BottomNavigation from '../../components/navigation/BottomNavigation';
import { saveHike } from '../../services/hikeService';
import { useAuth } from '../../context/AuthContext';
import HikingMap from '../../components/maps/HikingMap/HikingMap';

import styles from './RecordHike.module.scss';

const MAX_PHOTOS = 5;

const RecordHike: React.FC = () => {
  const navigate = useNavigate();
  const { routeId } = useParams<{ routeId: string }>();
  const { user } = useAuth();

  const route = routes.find(
    (item) => item.id === Number(routeId)
  );

  const {
    coordinates,
    distance,
    isTracking,
    isPaused,
    error,
    startTracking,
    pauseTracking,
    resumeTracking,
    stopTracking
  } = useGpsTracking();

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [starting, setStarting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmFinish, setConfirmFinish] = useState(false);

  // Fotografías seleccionadas durante la caminata
  const [photos, setPhotos] = useState<string[]>([]);
  const [photoLoading, setPhotoLoading] = useState(false);
  const [photoError, setPhotoError] = useState('');

  // Cronómetro: cuenta únicamente mientras se graba
  useEffect(() => {
    if (!isTracking) return;

    const interval = window.setInterval(() => {
      setElapsedSeconds((previous) => previous + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isTracking]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    return [hours, minutes, remainingSeconds]
      .map((value) => String(value).padStart(2, '0'))
      .join(':');
  };

  const handleStart = async () => {
    try {
      setStarting(true);
      await startTracking();
    } finally {
      setStarting(false);
    }
  };

  const handlePause = async () => {
    await pauseTracking();
  };

  const handleResume = async () => {
    await resumeTracking();
  };

  // Tomar fotografía con la cámara
  const handleTakePhoto = async () => {
    if (photos.length >= MAX_PHOTOS) {
      setPhotoError(`Puedes seleccionar máximo ${MAX_PHOTOS} fotografías.`);
      return;
    }

    setPhotoLoading(true);
    setPhotoError('');

    try {
      const result = await Camera.takePhoto({
        quality: 85
      });

      if (result.webPath) {
        setPhotos((previous) => [
          ...previous,
          result.webPath!
        ]);
      } else {
        setPhotoError('No fue posible obtener la fotografía.');
      }
    } catch (err) {
      console.error('Error al tomar fotografía:', err);
      setPhotoError(
        'No fue posible acceder a la cámara. Comprueba los permisos del dispositivo.'
      );
    } finally {
      setPhotoLoading(false);
    }
  };

  // Seleccionar fotografías de la galería
  const handleChoosePhotos = async () => {
    const remaining = MAX_PHOTOS - photos.length;

    if (remaining <= 0) {
      setPhotoError(`Puedes seleccionar máximo ${MAX_PHOTOS} fotografías.`);
      return;
    }

    setPhotoLoading(true);
    setPhotoError('');

    try {
      const result = await Camera.chooseFromGallery({
        quality: 85,
        allowMultipleSelection: true,
        limit: remaining
      });

      const selectedPhotos = result.results
        .map((item) => item.webPath)
        .filter((path): path is string => Boolean(path));

      setPhotos((previous) =>
        [...previous, ...selectedPhotos].slice(0, MAX_PHOTOS)
      );
    } catch (err) {
      console.error('Error al seleccionar fotografías:', err);
      setPhotoError(
        'No fue posible acceder a la galería. Inténtalo nuevamente.'
      );
    } finally {
      setPhotoLoading(false);
    }
  };

  // Eliminar una fotografía seleccionada
  const handleRemovePhoto = (index: number) => {
    setPhotos((previous) =>
      previous.filter((_, photoIndex) => photoIndex !== index)
    );

    setPhotoError('');
  };

  // Finalizar y guardar la caminata en Firebase
  const handleFinish = async () => {
    if (!route || saving) return;

    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setSaving(true);

      // Detener el seguimiento GPS
      await stopTracking();

      // Guardar la actividad en Firestore
      const hikeId = await saveHike(user.uid, {
        routeId: route.id,
        routeName: route.name,
        distanceKm: Number((distance / 1000).toFixed(2)),
        durationSeconds: elapsedSeconds,
        elevationGainM: null,
        coordinates
      });

      console.log('Caminata guardada correctamente:', hikeId);
      console.log('Fotografías seleccionadas:', photos.length);

      setConfirmFinish(false);

      // Ir al perfil después de guardar
      navigate('/profile', {
        state: {
          savedHike: true,
          hikeId
        }
      });

    } catch (error) {
      console.error('Error al guardar la caminata:', error);

      window.alert(
        'No se pudo guardar la caminata. Comprueba tu conexión e inténtalo nuevamente.'
      );

    } finally {
      setSaving(false);
    }
  };

  if (!route) {
    return (
      <IonPage>
        <IonContent className={styles.content}>
          <div className={styles.emptyState}>
            <h2>Ruta no encontrada</h2>
            <button onClick={() => navigate('/explore')}>
              Volver a explorar
            </button>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonContent fullscreen className={styles.content}>
        <div className={styles.page}>

          {/* ENCABEZADO */}
          <header className={styles.header}>
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Volver"
            >
              <IonIcon icon={arrowBackOutline} />
            </button>

            <div>
              <span>REGISTRO DE ACTIVIDAD</span>
              <h1>{route.name}</h1>
            </div>
          </header>

          {/* ESTADO GPS */}
          <div className={styles.gpsStatus}>
            <span
              className={
                isTracking
                  ? styles.activeDot
                  : styles.inactiveDot
              }
            />

            <span>
              {isTracking
                ? 'GPS ACTIVO'
                : isPaused
                  ? 'RECORRIDO PAUSADO'
                  : 'GPS SIN INICIAR'}
            </span>
          </div>

          {/* MAPA REAL */}
          <section className={styles.mapContainer}>
            <HikingMap coordinates={coordinates} />

            <div className={styles.coordinatesCount}>
              {coordinates.length} posiciones registradas
            </div>
          </section>

          {/* ESTADÍSTICAS */}
          <section className={styles.metrics}>

            <article className={styles.mainMetric}>
              <span>DISTANCIA RECORRIDA</span>
              <strong>
                {(distance / 1000).toFixed(2)}
                <small> km</small>
              </strong>
            </article>

            <div className={styles.secondaryMetrics}>

              <article>
                <IonIcon icon={timeOutline} />
                <span>TIEMPO</span>
                <strong>{formatTime(elapsedSeconds)}</strong>
              </article>

              <article>
                <IonIcon icon={trendingUpOutline} />
                <span>DESNIVEL</span>
                <strong>Por calcular</strong>
              </article>

            </div>
          </section>

          {/* FOTOGRAFÍAS DE LA CAMINATA */}
          <section className={styles.photoSection}>

            <div className={styles.photoHeading}>
              <div>
                <span>RECUERDOS DEL RECORRIDO</span>
                <h2>Mis fotografías</h2>
                <p>
                  Captura los momentos especiales de esta aventura.
                </p>
              </div>

              <div className={styles.photoCounter}>
                {photos.length}/{MAX_PHOTOS}
              </div>
            </div>

            <div className={styles.photoActions}>

              <button
                type="button"
                onClick={handleTakePhoto}
                disabled={photoLoading || photos.length >= MAX_PHOTOS}
              >
                <IonIcon icon={cameraOutline} />
                Tomar fotografía
              </button>

              <button
                type="button"
                onClick={handleChoosePhotos}
                disabled={photoLoading || photos.length >= MAX_PHOTOS}
              >
                <IonIcon icon={imagesOutline} />
                Elegir de galería
              </button>

            </div>

            {photoLoading && (
              <p className={styles.photoStatus}>
                Preparando fotografía...
              </p>
            )}

            {photoError && (
              <p className={styles.photoError}>
                {photoError}
              </p>
            )}

            {photos.length > 0 ? (
              <div className={styles.photoGrid}>
                {photos.map((photo, index) => (
                  <div
                    key={`${photo}-${index}`}
                    className={styles.photoItem}
                  >
                    <img
                      src={photo}
                      alt={`Fotografía ${index + 1} de la caminata`}
                    />

                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(index)}
                      aria-label={`Eliminar fotografía ${index + 1}`}
                    >
                      <IonIcon icon={closeCircleOutline} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.emptyPhotos}>
                <IonIcon icon={cameraOutline} />
                <span>
                  Todavía no has agregado fotografías a esta caminata.
                </span>
              </div>
            )}

            <p className={styles.photoDisclaimer}>
              Las fotografías son una vista previa temporal y no se
              guardan permanentemente en el registro.
            </p>

          </section>

          {/* INFORMACIÓN GPS */}
          {error && (
            <div className={styles.errorMessage}>
              <IonIcon icon={alertCircleOutline} />
              <span>{error}</span>
            </div>
          )}

          {!isTracking && !isPaused && (
            <p className={styles.information}>
              Activa tu ubicación para comenzar a registrar
              el recorrido.
            </p>
          )}

          {/* CONTROLES */}
          <section className={styles.controls}>

            {!isTracking && !isPaused ? (

              <button
                type="button"
                className={styles.startButton}
                onClick={handleStart}
                disabled={starting}
              >
                <IonIcon icon={footstepsOutline} />
                {starting ? 'Iniciando GPS...' : 'Comenzar recorrido'}
              </button>

            ) : (

              <>
                {isTracking ? (
                  <button
                    type="button"
                    className={styles.pauseButton}
                    onClick={handlePause}
                  >
                    <IonIcon icon={pauseOutline} />
                    Pausar
                  </button>
                ) : (
                  <button
                    type="button"
                    className={styles.startButton}
                    onClick={handleResume}
                  >
                    <IonIcon icon={playOutline} />
                    Reanudar
                  </button>
                )}

                <button
                  type="button"
                  className={styles.finishButton}
                  onClick={() => setConfirmFinish(true)}
                >
                  <IonIcon icon={stopOutline} />
                  Finalizar
                </button>
              </>
            )}

          </section>

          {/* CONFIRMAR FINALIZACIÓN */}
          {confirmFinish && (
            <div className={styles.confirmOverlay}>
              <div className={styles.confirmModal}>
                <h2>¿Finalizar recorrido?</h2>

                <p>
                  Se guardarán las posiciones y el tiempo
                  registrados durante tu caminata.
                </p>

                <button
                  type="button"
                  className={styles.startButton}
                  onClick={handleFinish}
                  disabled={saving}
                >
                  {saving
                    ? 'Guardando actividad...'
                    : 'Confirmar y continuar'}
                </button>

                <button
                  type="button"
                  className={styles.cancelButton}
                  onClick={() => setConfirmFinish(false)}
                  disabled={saving}
                >
                  Seguir caminando
                </button>
              </div>
            </div>
          )}

        </div>
      </IonContent>

      <BottomNavigation />
    </IonPage>
  );
};

export default RecordHike;
