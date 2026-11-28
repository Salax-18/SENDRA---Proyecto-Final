
import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  IonContent,
  IonIcon,
  IonPage,
  useIonViewWillEnter
} from '@ionic/react';

import {
  lockClosedOutline,
  personOutline,
  logOutOutline,
  walkOutline,
  trendingUpOutline,
  calendarOutline,
  locationOutline,
  notificationsOutline,
  downloadOutline,
  resizeOutline,
  chevronForwardOutline,
  chevronDownOutline,
  chevronUpOutline,
  shieldOutline,
  helpCircleOutline,
  ellipsisVerticalOutline,
  trashOutline,
  closeOutline,
  timeOutline
} from 'ionicons/icons';

import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';

import { auth } from '../../firebase/config';
import { useAuth } from '../../context/AuthContext';

import {
  getUserHikes,
  deleteHike,
  type Hike
} from '../../services/hikeService';

import BottomNavigation from '../../components/navigation/BottomNavigation';
import HikingMap from '../../components/maps/HikingMap/HikingMap';

import profilePhoto from '../../assets/images/PerfilFoto.jpg';
import katheProfile from '../../assets/images/KathePerfil.jpg';

import styles from './Profile.module.scss';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  const [hikes, setHikes] = useState<Hike[]>([]);
  const [loadingHikes, setLoadingHikes] = useState(false);
  const [hikeError, setHikeError] = useState('');

  const [weatherAlerts, setWeatherAlerts] = useState(true);
  const [offlineMaps, setOfflineMaps] = useState(false);
  const [metricSystem, setMetricSystem] = useState(true);

  const [expandedMapHikeId, setExpandedMapHikeId] = useState<string | null>(null);
  const [historyExpanded, setHistoryExpanded] = useState(true);
  const [activeMenuHikeId, setActiveMenuHikeId] = useState<string | null>(null);

  const [selectedHike, setSelectedHike] = useState<Hike | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Cargar caminatas desde Firebase
  const loadHikes = useCallback(async () => {
    if (!user) {
      setHikes([]);
      return;
    }

    try {
      setLoadingHikes(true);
      setHikeError('');

      const userHikes = await getUserHikes(user.uid);
      setHikes(userHikes);

      console.log('Caminatas cargadas:', userHikes);
    } catch (error) {
      console.error('Error al consultar caminatas:', error);
      setHikeError('No fue posible cargar tu historial. Inténtalo nuevamente.');
    } finally {
      setLoadingHikes(false);
    }
  }, [user]);

  useEffect(() => {
    if (!loading) {
      void loadHikes();
    }
  }, [loadHikes, loading]);

  // Actualizar al entrar nuevamente al perfil
  useIonViewWillEnter(() => {
    if (!loading) {
      void loadHikes();
    }
  }, [loadHikes, loading]);

  // Calcular estadísticas
  const statistics = useMemo(() => {
    return hikes.reduce(
      (total, hike) => ({
        completedHikes: total.completedHikes + 1,
        distance: total.distance + (hike.distanceKm ?? 0),
        elevation: total.elevation + (hike.elevationGainM ?? 0)
      }),
      {
        completedHikes: 0,
        distance: 0,
        elevation: 0
      }
    );
  }, [hikes]);

  // Nivel de experiencia
  const experienceLevel = useMemo(() => {
    const count = statistics.completedHikes;

    if (count === 0) return 'Principiante';
    if (count < 5) return 'Caminante en formación';
    if (count < 10) return 'Senderista intermedio';

    return 'Senderista experimentado';
  }, [statistics.completedHikes]);

  // Formatear fecha
  const formatDate = (date: Date | null) => {
    if (!date) return 'Fecha no disponible';

    return new Intl.DateTimeFormat('es-CO', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  // Formatear duración
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) {
      return `${hours} h ${minutes} min`;
    }

    return `${minutes} min`;
  };

  // Eliminar caminata
  const handleDeleteHike = async () => {
    if (!user || !selectedHike || deleting) return;

    try {
      setDeleting(true);
      setHikeError('');

      await deleteHike(user.uid, selectedHike.id);

      setHikes((previous) =>
        previous.filter((hike) => hike.id !== selectedHike.id)
      );

      setExpandedMapHikeId(null);
      setSelectedHike(null);
      setActiveMenuHikeId(null);

      console.log('Caminata eliminada correctamente');
    } catch (error) {
      console.error('Error al eliminar caminata:', error);
      setHikeError('No fue posible eliminar la caminata. Inténtalo nuevamente.');
    } finally {
      setDeleting(false);
    }
  };

  // Cerrar sesión
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/explore', { replace: true });
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  // Esperar a que Firebase compruebe la sesión
  if (loading) {
    return (
      <IonPage>
        <IonContent className={styles.content} />
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonContent fullscreen className={styles.content}>
        <div className={styles.page}>
          {!user ? (
            /* PERFIL PARA VISITANTES */
            <section className={styles.guestScreen}>
              <img
                src={profilePhoto}
                alt="Paisaje de montaña de SENDRA"
                className={styles.backgroundImage}
              />

              <div className={styles.overlay} />

              <div className={styles.guestContent}>
                <div className={styles.lockIcon}>
                  <IonIcon icon={lockClosedOutline} />
                </div>

                <h1>TU PERFIL DE MONTAÑA</h1>

                <p>
                  Guarda rutas, define tu nivel de experiencia
                  y lleva el historial de todas tus caminatas.
                </p>

                <button
                  type="button"
                  className={styles.primaryButton}
                  onClick={() => navigate('/register')}
                >
                  Crear cuenta gratis
                </button>

                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={() => navigate('/login')}
                >
                  Iniciar sesión
                </button>
              </div>
            </section>
          ) : (
            /* PERFIL AUTENTICADO */
            <section className={styles.authenticatedScreen}>
              {/* PORTADA */}
              <div
                className={styles.profileCover}
                style={{
                  backgroundImage: `url(${katheProfile})`
                }}
              >
                <span className={styles.profileCoverLabel}>
                  MI PERFIL
                </span>
              </div>

              {/* INFORMACIÓN DEL USUARIO */}
              <div className={styles.userInfo}>
                <div className={styles.avatar}>
                  {(user.displayName || user.email || 'S')
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <div className={styles.userDetails}>
                  <h1>
                    {user.displayName || 'Explorador SENDRA'}
                  </h1>
                  <p>{user.email}</p>
                </div>
              </div>

              {/* ESTADÍSTICAS */}
              <section className={styles.statsSection}>
                {loadingHikes ? (
                  <p className={styles.statusMessage}>
                    Cargando tus estadísticas...
                  </p>
                ) : hikeError ? (
                  <p className={styles.errorMessage}>
                    {hikeError}
                  </p>
                ) : (
                  <div className={styles.statsGrid}>
                    <article className={styles.statCard}>
                      <IonIcon icon={walkOutline} />
                      <strong>{statistics.completedHikes}</strong>
                      <span>CAMINATAS</span>
                    </article>

                    <article className={styles.statCard}>
                      <IonIcon icon={locationOutline} />
                      <strong>{statistics.distance.toFixed(1)} km</strong>
                      <span>RECORRIDOS</span>
                    </article>

                    <article className={styles.statCard}>
                      <IonIcon icon={trendingUpOutline} />
                      <strong>
                        {statistics.elevation.toLocaleString('es-CO')} m
                      </strong>
                      <span>DESNIVEL</span>
                    </article>
                  </div>
                )}
              </section>

              {/* NIVEL DE EXPERIENCIA */}
              <section className={styles.experienceSection}>
                <h2>MI EXPERIENCIA</h2>

                <div className={styles.experienceCard}>
                  <div className={styles.experienceIcon}>
                    <IonIcon icon={trendingUpOutline} />
                  </div>

                  <div className={styles.experienceInfo}>
                    <span>NIVEL ACTUAL</span>
                    <h3>{experienceLevel}</h3>
                    <p>
                      Sigue explorando nuevas rutas y acumulando
                      experiencias en la montaña.
                    </p>
                  </div>
                </div>
              </section>

              {/* HISTORIAL DE CAMINATAS */}
              <section className={styles.historySection}>
                <button
                  type="button"
                  className={styles.historyToggle}
                  onClick={() => setHistoryExpanded((previous) => !previous)}
                  aria-expanded={historyExpanded}
                >
                  <span className={styles.sectionHeading}>
                    <strong>MI HISTORIAL</strong>
                    <span>{statistics.completedHikes} actividades</span>
                  </span>

                  <IonIcon
                    icon={
                      historyExpanded
                        ? chevronUpOutline
                        : chevronDownOutline
                    }
                  />
                </button>

                {historyExpanded && (
                  <div className={styles.historyContent}>
                    {loadingHikes ? (
                      <p className={styles.statusMessage}>
                        Cargando tu historial...
                      </p>
                    ) : hikeError ? (
                      <p className={styles.errorMessage}>
                        No se pudo cargar el historial.
                      </p>
                    ) : hikes.length === 0 ? (
                      <div className={styles.emptyHistory}>
                        <IonIcon icon={walkOutline} />
                        <h3>Tu primera aventura te espera</h3>

                        <p>
                          Cuando completes y registres una caminata,
                          aparecerá aquí tu recorrido.
                        </p>

                        <button
                          type="button"
                          onClick={() => navigate('/explore')}
                        >
                          Explorar rutas
                        </button>
                      </div>
                    ) : (
                      <div className={styles.hikeList}>
                        {hikes.map((hike) => (
                          <div
                            key={hike.id}
                            className={styles.hikeItem}
                          >
                            <article className={styles.hikeCard}>
                              <div className={styles.hikeIcon}>
                                <IonIcon icon={walkOutline} />
                              </div>

                              <div className={styles.hikeInfo}>
                                <h3>{hike.routeName}</h3>

                                <p>
                                  <IonIcon icon={locationOutline} />
                                  {hike.location || 'Ubicación no disponible'}
                                </p>

                                <span>
                                  <IonIcon icon={calendarOutline} />
                                  {formatDate(hike.completedAt)}
                                </span>

                                <span>
                                  <IonIcon icon={timeOutline} />
                                  {formatDuration(hike.durationSeconds)}
                                </span>
                              </div>

                              <div className={styles.hikeDistance}>
                                <strong>
                                  {(hike.distanceKm ?? 0).toFixed(1)}
                                </strong>
                                <span>km</span>
                              </div>

                              {/* MENÚ DE OPCIONES */}
                              <div className={styles.hikeActions}>
                                <button
                                  type="button"
                                  className={styles.hikeMenuButton}
                                  aria-label={`Opciones de ${hike.routeName}`}
                                  aria-expanded={activeMenuHikeId === hike.id}
                                  onClick={() =>
                                    setActiveMenuHikeId(
                                      activeMenuHikeId === hike.id
                                        ? null
                                        : hike.id
                                    )
                                  }
                                >
                                  <IonIcon icon={ellipsisVerticalOutline} />
                                </button>

                                {activeMenuHikeId === hike.id && (
                                  <div className={styles.hikeMenu}>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedHike(hike);
                                        setActiveMenuHikeId(null);
                                      }}
                                    >
                                      <IonIcon icon={trashOutline} />
                                      Eliminar caminata
                                    </button>
                                  </div>
                                )}
                              </div>
                            </article>

                            {/* BOTÓN PARA MOSTRAR EL MAPA */}
                            <button
                              type="button"
                              className={styles.viewMapButton}
                              onClick={() =>
                                setExpandedMapHikeId(
                                  expandedMapHikeId === hike.id
                                    ? null
                                    : hike.id
                                )
                              }
                            >
                              {expandedMapHikeId === hike.id
                                ? 'Ocultar recorrido'
                                : 'Ver recorrido'}
                            </button>

                            {/* MAPA DEL RECORRIDO */}
                            {expandedMapHikeId === hike.id && (
                              <div className={styles.savedMapContainer}>
                                {hike.coordinates &&
                                hike.coordinates.length > 0 ? (
                                  <>
                                    <p className={styles.mapDescription}>
                                      Recorrido GPS de tu caminata
                                    </p>

                                    <HikingMap
                                      coordinates={hike.coordinates}
                                    />
                                  </>
                                ) : (
                                  <p className={styles.noMapData}>
                                    Esta caminata no tiene un recorrido GPS
                                    guardado.
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* PREFERENCIAS */}
              <section className={styles.settingsSection}>
                <h2>PREFERENCIAS</h2>

                <div className={styles.settingsCard}>
                  <div className={styles.preferenceRow}>
                    <IonIcon icon={notificationsOutline} />
                    <span>Alertas de clima en rutas guardadas</span>

                    <button
                      type="button"
                      className={`${styles.toggle} ${weatherAlerts ? styles.toggleActive : ''}`}
                      aria-label="Activar alertas de clima"
                      aria-pressed={weatherAlerts}
                      onClick={() => setWeatherAlerts(!weatherAlerts)}
                    >
                      <span />
                    </button>
                  </div>

                  <div className={styles.preferenceRow}>
                    <IonIcon icon={downloadOutline} />
                    <span>Mapas sin conexión</span>

                    <button
                      type="button"
                      className={`${styles.toggle} ${offlineMaps ? styles.toggleActive : ''}`}
                      aria-label="Activar mapas sin conexión"
                      aria-pressed={offlineMaps}
                      onClick={() => setOfflineMaps(!offlineMaps)}
                    >
                      <span />
                    </button>
                  </div>

                  <div className={styles.preferenceRow}>
                    <IonIcon icon={resizeOutline} />
                    <span>Sistema métrico</span>

                    <button
                      type="button"
                      className={`${styles.toggle} ${metricSystem ? styles.toggleActive : ''}`}
                      aria-label="Activar sistema métrico"
                      aria-pressed={metricSystem}
                      onClick={() => setMetricSystem(!metricSystem)}
                    >
                      <span />
                    </button>
                  </div>
                </div>
              </section>

              {/* CONFIGURACIÓN */}
              <section className={styles.settingsSection}>
                <h2>CONFIGURACIÓN</h2>

                <div className={styles.settingsCard}>
                  <div className={styles.configurationRow}>
                    <IonIcon icon={personOutline} />
                    <span>Datos de la cuenta</span>
                    <IonIcon
                      icon={chevronForwardOutline}
                      className={styles.rowArrow}
                    />
                  </div>

                  <div className={styles.configurationRow}>
                    <IonIcon icon={shieldOutline} />
                    <span>Privacidad y seguridad</span>
                    <IonIcon
                      icon={chevronForwardOutline}
                      className={styles.rowArrow}
                    />
                  </div>

                  <div className={styles.configurationRow}>
                    <IonIcon icon={helpCircleOutline} />
                    <span>Ayuda y seguridad en montaña</span>
                    <IonIcon
                      icon={chevronForwardOutline}
                      className={styles.rowArrow}
                    />
                  </div>

                  <button
                    type="button"
                    className={styles.logoutButton}
                    onClick={handleLogout}
                  >
                    <IonIcon icon={logOutOutline} />
                    <span>Cerrar sesión</span>
                  </button>
                </div>
              </section>
            </section>
          )}
        </div>

        {/* MODAL DE CONFIRMACIÓN DE ELIMINACIÓN */}
        {selectedHike && (
          <div className={styles.deleteOverlay}>
            <div
              className={styles.deleteModal}
              role="dialog"
              aria-modal="true"
              aria-labelledby="delete-hike-title"
            >
              <button
                type="button"
                className={styles.closeModalButton}
                onClick={() => setSelectedHike(null)}
                disabled={deleting}
                aria-label="Cerrar"
              >
                <IonIcon icon={closeOutline} />
              </button>

              <div className={styles.deleteIcon}>
                <IonIcon icon={trashOutline} />
              </div>

              <h2 id="delete-hike-title">
                ¿Eliminar caminata?
              </h2>

              <p>
                ¿Estás segura de que deseas eliminar el registro de
                <strong> {selectedHike.routeName}</strong>?
              </p>

              <p className={styles.deleteWarning}>
                Esta acción eliminará la actividad de tu historial
                y no se puede deshacer.
              </p>

              <button
                type="button"
                className={styles.confirmDeleteButton}
                onClick={handleDeleteHike}
                disabled={deleting}
              >
                {deleting ? 'Eliminando...' : 'Sí, eliminar caminata'}
              </button>

              <button
                type="button"
                className={styles.cancelDeleteButton}
                onClick={() => setSelectedHike(null)}
                disabled={deleting}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </IonContent>

      <BottomNavigation />
    </IonPage>
  );
};

export default Profile;
