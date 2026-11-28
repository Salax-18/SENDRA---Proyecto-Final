
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  IonContent,
  IonIcon,
  IonPage,
  useIonViewWillEnter
} from '@ionic/react';

import {
  lockClosedOutline,
  walkOutline,
  trendingUpOutline,
  locationOutline,
  calendarOutline,
  timeOutline,
  checkmarkCircle,
  ellipseOutline,
 trailSignOutline,
  flagOutline,
  trophyOutline,
  leafOutline,
  waterOutline,
  fitnessOutline,
 bagHandleOutline,
  refreshOutline,
  chevronForwardOutline
} from 'ionicons/icons';

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getUserHikes, type Hike } from '../../services/hikeService';

import BottomNavigation from '../../components/navigation/BottomNavigation';
import progressPhoto from '../../assets/images/ProgresoFoto.jpg';

import styles from './Progress.module.scss';

interface PreparationTask {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const preparationTasks: PreparationTask[] = [
  {
    id: 'physical',
    title: 'Entrenamiento físico',
    description: 'Realiza una sesión de caminata o ejercicio',
    icon: fitnessOutline
  },
  {
    id: 'hydration',
    title: 'Hidratación',
    description: 'Prepara tu plan de hidratación para la ruta',
    icon: waterOutline
  },
  {
    id: 'equipment',
    title: 'Revisar equipo',
    description: 'Comprueba tu calzado, mochila y accesorios',
    icon: bagHandleOutline
  },
  {
    id: 'nutrition',
    title: 'Alimentación',
    description: 'Organiza tus alimentos y snacks para la caminata',
    icon: leafOutline
  },
  {
    id: 'route',
    title: 'Conocer la ruta',
    description: 'Consulta distancia, dificultad y desnivel',
    icon: locationOutline
  },
  {
    id: 'rest',
    title: 'Descanso',
    description: 'Procura dormir bien antes de tu próxima aventura',
    icon: timeOutline
  }
];

const Progress: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  const [hikes, setHikes] = useState<Hike[]>([]);
  const [loadingHikes, setLoadingHikes] = useState(false);
  const [hikeError, setHikeError] = useState('');

  const [completedTasks, setCompletedTasks] = useState<string[]>([]);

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
    } catch (error) {
      console.error('Error al cargar el progreso:', error);
      setHikeError('No fue posible cargar tus caminatas. Inténtalo nuevamente.');
    } finally {
      setLoadingHikes(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      setCompletedTasks([]);
      return;
    }

    const storageKey = `sendra-preparation-${user.uid}`;

    try {
      const savedTasks = localStorage.getItem(storageKey);
      setCompletedTasks(savedTasks ? JSON.parse(savedTasks) : []);
    } catch (error) {
      console.error('Error al recuperar las actividades:', error);
      setCompletedTasks([]);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      void loadHikes();
    } else {
      setHikes([]);
    }
  }, [user, loadHikes]);

  useIonViewWillEnter(() => {
    if (user) {
      void loadHikes();
    }
  }, [user, loadHikes]);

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

  const experienceLevel = useMemo(() => {
    const count = statistics.completedHikes;

    if (count === 0) return 'Principiante';
    if (count < 5) return 'Caminante en formación';
    if (count < 10) return 'Senderista intermedio';

    return 'Senderista experimentado';
  }, [statistics.completedHikes]);

  const nextLevel = useMemo(() => {
    const count = statistics.completedHikes;

    if (count < 1) {
      return {
        title: 'Primera caminata',
        remaining: 1 - count,
        percentage: 0
      };
    }

    if (count < 5) {
      return {
        title: 'Senderista intermedio',
        remaining: 5 - count,
        percentage: (count / 5) * 100
      };
    }

    if (count < 10) {
      return {
        title: 'Senderista experimentado',
        remaining: 10 - count,
        percentage: (count / 10) * 100
      };
    }

    return {
      title: 'Nivel experimentado alcanzado',
      remaining: 0,
      percentage: 100
    };
  }, [statistics.completedHikes]);

  const completedTasksCount = completedTasks.length;
  const preparationPercentage = Math.round(
    (completedTasksCount / preparationTasks.length) * 100
  );

  const toggleTask = (taskId: string) => {
    if (!user) return;

    setCompletedTasks((previous) => {
      const updated = previous.includes(taskId)
        ? previous.filter((id) => id !== taskId)
        : [...previous, taskId];

      localStorage.setItem(
        `sendra-preparation-${user.uid}`,
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  const formatDate = (date: Date | null) => {
    if (!date) return 'Fecha no disponible';

    return new Intl.DateTimeFormat('es-CO', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date);
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) return `${hours} h ${minutes} min`;
    return `${minutes} min`;
  };

  const achievements = [
    {
      id: 'first',
      title: 'Primer paso',
      description: 'Completa tu primera caminata',
      unlocked: statistics.completedHikes >= 1,
      icon: walkOutline
    },
    {
      id: 'five',
      title: 'Explorador constante',
      description: 'Registra cinco caminatas',
      unlocked: statistics.completedHikes >= 5,
      icon: trailSignOutline
    },
    {
      id: 'distance',
      title: 'Nuevos horizontes',
      description: 'Recorre 20 kilómetros',
      unlocked: statistics.distance >= 20,
      icon: flagOutline
    },
    {
      id: 'elevation',
      title: 'Camino a la cumbre',
      description: 'Acumula 1.000 metros de desnivel',
      unlocked: statistics.elevation >= 1000,
      icon: trendingUpOutline
    }
  ];

  const unlockedAchievements = achievements.filter(
    (achievement) => achievement.unlocked
  ).length;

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
            <section className={styles.guestScreen}>
              <img
                src={progressPhoto}
                alt="Paisaje de montaña de SENDRA"
                className={styles.backgroundImage}
              />

              <div className={styles.guestOverlay} />

              <div className={styles.guestContent}>
                <div className={styles.lockIcon}>
                  <IonIcon icon={lockClosedOutline} />
                </div>

                <span className={styles.eyebrow}>
                  TU EXPERIENCIA EN LA MONTAÑA
                </span>

                <h1>TU MONTAÑA TE ESPERA</h1>

                <p>
                  Crea una cuenta para registrar caminatas,
                  completar actividades de preparación y ver
                  cómo avanza tu camino hacia nuevas cumbres.
                </p>

                <button
                  className={styles.primaryButton}
                  onClick={() => navigate('/register')}
                >
                  Crear cuenta gratis
                </button>

                <button
                  className={styles.secondaryButton}
                  onClick={() => navigate('/login')}
                >
                  Ya tengo una cuenta
                </button>
              </div>
            </section>
          ) : (
            <section className={styles.authenticatedScreen}>
              <header className={styles.pageHeader}>
                <span className={styles.eyebrow}>TU CAMINO EN LA MONTAÑA</span>
                <h1>MI PROGRESO</h1>
                <p>
                  Cada paso cuenta. Sigue descubriendo hasta dónde
                  puedes llegar.
                </p>
              </header>

              {/* NIVEL Y PROGRESO */}
             
<section className={styles.summitCard}>
  <div className={styles.summitTop}>
    <div>
      <span className={styles.cardEyebrow}>NIVEL SUGERIDO · {experienceLevel.toUpperCase()}</span>
      <div className={styles.summitPercentage}>
        {Math.round(nextLevel.percentage)}
        <small>%</small>
      </div>
      <p>
        {statistics.completedHikes} caminatas registradas
      </p>
    </div>

    <div className={styles.ascentBadge}>
      <span>✧</span> En ascenso
    </div>
  </div>

  <div className={styles.mountainIllustration}>
    <svg
      className={styles.mountainSvg}
      viewBox="0 0 420 360"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Ilustración de una montaña con cinco etapas de progreso"
    >
      <defs>
        <linearGradient id="mountainFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#71845b" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#243d2a" stopOpacity="0.95" />
        </linearGradient>

        <linearGradient id="snowFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3ead8" />
          <stop offset="100%" stopColor="#b9b8a3" />
        </linearGradient>

        <pattern
          id="contourLines"
          width="100"
          height="70"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-20 40 Q20 0 70 35 T160 30"
            fill="none"
            stroke="#9ba68a"
            strokeOpacity="0.13"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      {/* Curvas topográficas */}
      <rect
        width="420"
        height="360"
        fill="url(#contourLines)"
      />

      {/* Montaña principal */}
      <path
        d="M5 350 L75 270 L135 225 L205 100 L250 145 L295 130 L410 260 L420 350 Z"
        fill="url(#mountainFill)"
      />

      {/* Laderas */}
      <path
        d="M5 350 L135 225 L205 100 L250 145 L185 260 L120 350 Z"
        fill="#526c45"
        opacity="0.55"
      />

      <path
        d="M205 100 L250 145 L295 130 L410 260 L330 350 L220 350 L185 260 Z"
        fill="#344f35"
        opacity="0.8"
      />

      {/* Nieve de la cumbre */}
      <path
        d="M205 100 L225 113 L239 132 L253 147 L267 157 L250 150 L238 164 L224 145 L215 135 L197 125 Z"
        fill="url(#snowFill)"
      />

      {/* Sendero de fondo */}
      <path
        d="M65 315 L245 275 L135 215 L310 150 L245 100"
        fill="none"
        stroke="#d6c39b"
        strokeOpacity="0.3"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="5 8"
      />

      {/* Sendero completado */}
      <path
        d="M65 315 L245 275 L135 215"
        fill="none"
        stroke="#f3bd61"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Sendero hacia la cumbre */}
      <path
        d="M135 215 L310 150 L245 100"
        fill="none"
        stroke="#d6c39b"
        strokeOpacity="0.45"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="5 8"
      />

      {/* Estrellas y detalles */}
      <g fill="#e6dfc9" opacity="0.65">
        <circle cx="35" cy="95" r="2" />
        <circle cx="85" cy="65" r="1.5" />
        <circle cx="345" cy="72" r="2" />
        <circle cx="385" cy="120" r="1.5" />
        <circle cx="355" cy="220" r="2" />
        <circle cx="170" cy="48" r="1.5" />
      </g>

      {/* BASE */}
      <circle cx="65" cy="315" r="12" fill="#f3bd61" stroke="#f4ead7" strokeWidth="2" />
      <text x="12" y="320" fill="#f4ead7" fontSize="13" fontWeight="bold">BASE</text>

      {/* BOSQUE */}
      <circle cx="245" cy="275" r="12" fill="#f3bd61" stroke="#f4ead7" strokeWidth="2" />
      <text x="265" y="280" fill="#f4ead7" fontSize="13" fontWeight="bold">BOSQUE</text>

      {/* PÁRAMO */}
      <circle cx="135" cy="215" r="12" fill="#f3bd61" stroke="#f4ead7" strokeWidth="2" />
      <text x="53" y="220" fill="#f4ead7" fontSize="13" fontWeight="bold">PÁRAMO</text>

      {/* FILO */}
      <circle cx="310" cy="150" r="8" fill="#101b13" stroke="#b9a87f" strokeWidth="2" />
      <text x="329" y="155" fill="#a99f85" fontSize="12" fontWeight="bold">FILO</text>

      {/* CUMBRE */}
      <circle cx="245" cy="100" r="8" fill="#101b13" stroke="#b9a87f" strokeWidth="2" />
      <text x="263" y="105" fill="#a99f85" fontSize="12" fontWeight="bold">CUMBRE</text>
    </svg>
  </div>

  <p className={styles.mountainCaption}>
    Cada actividad suma un paso y cada caminata, dos.
    Sigue avanzando hacia tu próxima cumbre.
  </p>
</section>


              {/* ESTADÍSTICAS */}
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <div>
                    <span className={styles.eyebrow}>TUS RESULTADOS</span>
                    <h2>Resumen de actividad</h2>
                  </div>
                </div>

                {loadingHikes ? (
                  <p className={styles.statusMessage}>
                    Cargando tus estadísticas...
                  </p>
                ) : hikeError ? (
                  <div className={styles.errorBox}>
                    <p>{hikeError}</p>
                    <button onClick={() => void loadHikes()}>
                      <IonIcon icon={refreshOutline} />
                      Reintentar
                    </button>
                  </div>
                ) : (
                  <div className={styles.statsGrid}>
                    <article className={styles.statCard}>
                      <div className={styles.statIcon}>
                        <IonIcon icon={walkOutline} />
                      </div>
                      <strong>{statistics.completedHikes}</strong>
                      <span>CAMINATAS</span>
                    </article>

                    <article className={styles.statCard}>
                      <div className={styles.statIcon}>
                        <IonIcon icon={locationOutline} />
                      </div>
                      <strong>{statistics.distance.toFixed(1)}</strong>
                      <span>KILÓMETROS</span>
                    </article>

                    <article className={styles.statCard}>
                      <div className={styles.statIcon}>
                        <IonIcon icon={trendingUpOutline} />
                      </div>
                      <strong>
                        {Math.round(statistics.elevation).toLocaleString('es-CO')}
                      </strong>
                      <span>DESNIVEL (M)</span>
                    </article>
                  </div>
                )}
              </section>

              {/* PREPARACIÓN */}
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <div>
                    <span className={styles.eyebrow}>ANTES DE SALIR</span>
                    <h2>Prepara tu aventura</h2>
                  </div>

                  <span className={styles.taskCount}>
                    {completedTasksCount}/{preparationTasks.length}
                  </span>
                </div>

                <div className={styles.preparationCard}>
                  <div className={styles.preparationSummary}>
                    <div>
                      <strong>Tu preparación</strong>
                      <p>
                        Completa estas actividades antes de tu próxima ruta.
                      </p>
                    </div>
                    <strong className={styles.preparationPercentage}>
                      {preparationPercentage}%
                    </strong>
                  </div>

                  <div className={styles.preparationBar}>
                    <div
                      className={styles.preparationBarFill}
                      style={{ width: `${preparationPercentage}%` }}
                    />
                  </div>

                  <div className={styles.taskList}>
                    {preparationTasks.map((task) => {
                      const completed = completedTasks.includes(task.id);

                      return (
                        <button
                          key={task.id}
                          type="button"
                          className={`${styles.taskItem} ${
                            completed ? styles.taskCompleted : ''
                          }`}
                          onClick={() => toggleTask(task.id)}
                          aria-pressed={completed}
                        >
                          <span className={styles.taskIcon}>
                            <IonIcon icon={task.icon} />
                          </span>

                          <span className={styles.taskText}>
                            <strong>{task.title}</strong>
                            <small>{task.description}</small>
                          </span>

                          <IonIcon
                            className={styles.taskCheck}
                            icon={completed ? checkmarkCircle : ellipseOutline}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* HISTORIAL */}
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <div>
                    <span className={styles.eyebrow}>TUS EXPERIENCIAS</span>
                    <h2>Caminatas registradas</h2>
                  </div>

                  <button
                    className={styles.textLink}
                    onClick={() => navigate('/profile')}
                  >
                    Ver perfil
                    <IonIcon icon={chevronForwardOutline} />
                  </button>
                </div>

                {loadingHikes ? (
                  <p className={styles.statusMessage}>
                    Cargando tus caminatas...
                  </p>
                ) : hikes.length === 0 ? (
                  <div className={styles.emptyCard}>
                    <IonIcon icon={walkOutline} />
                    <h3>Tu primera aventura te espera</h3>
                    <p>
                      Cuando completes una caminata y la registres,
                      aparecerá aquí.
                    </p>
                    <button onClick={() => navigate('/explore')}>
                      Explorar rutas
                    </button>
                  </div>
                ) : (
                  <div className={styles.hikeList}>
                    {hikes.slice(0, 4).map((hike) => (
                      <article key={hike.id} className={styles.hikeItem}>
                        <div className={styles.hikeIcon}>
                          <IonIcon icon={walkOutline} />
                        </div>

                        <div className={styles.hikeInfo}>
                          <strong>{hike.routeName}</strong>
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
                          <strong>{(hike.distanceKm ?? 0).toFixed(1)}</strong>
                          <small>km</small>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>

              {/* LOGROS */}
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <div>
                    <span className={styles.eyebrow}>TUS CONQUISTAS</span>
                    <h2>Logros</h2>
                  </div>

                  <span className={styles.taskCount}>
                    {unlockedAchievements}/{achievements.length}
                  </span>
                </div>

                <div className={styles.achievementGrid}>
                  {achievements.map((achievement) => (
                    <article
                      key={achievement.id}
                      className={`${styles.achievementCard} ${
                        achievement.unlocked ? styles.achievementUnlocked : ''
                      }`}
                    >
                      <div className={styles.achievementIcon}>
                        <IonIcon icon={achievement.unlocked
                          ? trophyOutline
                          : achievement.icon}
                        />
                      </div>

                      <strong>{achievement.title}</strong>
                      <p>{achievement.description}</p>

                      <span>
                        {achievement.unlocked ? 'DESBLOQUEADO' : 'POR CONSEGUIR'}
                      </span>
                    </article>
                  ))}
                </div>
              </section>

              {/* PRÓXIMO OBJETIVO */}
              <section className={styles.goalCard}>
                <div className={styles.goalIcon}>
                  <IonIcon icon={flagOutline} />
                </div>

                <div>
                  <span className={styles.eyebrow}>TU PRÓXIMO OBJETIVO</span>
                  <h2>Una nueva cumbre te espera</h2>
                  <p>
                    Explora las rutas disponibles y encuentra tu próximo desafío.
                  </p>
                  <button onClick={() => navigate('/explore')}>
                    Descubrir rutas
                    <IonIcon icon={chevronForwardOutline} />
                  </button>
                </div>
              </section>
            </section>
          )}
        </div>
      </IonContent>

      <BottomNavigation />
    </IonPage>
  );
};

export default Progress;
