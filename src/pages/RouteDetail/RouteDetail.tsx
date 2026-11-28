
import { useState } from 'react';

import {
  IonContent,
  IonIcon,
  IonPage
} from '@ionic/react';

import {
  arrowBackOutline,
  bookmark,
  bookmarkOutline,
  chevronDownOutline,
  chevronUpOutline,
  locationOutline,
  footstepsOutline,
  trendingUpOutline,
  alertCircleOutline
} from 'ionicons/icons';

import { useNavigate, useParams } from 'react-router-dom';

import { routes } from '../../data/routes';
import { useAuth } from '../../context/AuthContext';

import BottomNavigation from '../../components/navigation/BottomNavigation';
import RouteMap from '../../components/maps/RouteMap/RouteMap';
import RouteComments from '../../components/routes/RouteComments/RouteComments';
import CommunityGallery from '../../components/routes/CommunityGallery/CommunityGallery';

import styles from './RouteDetail.module.scss';

interface DetailSection {
  id: string;
  number: string;
  title: string;
  content: React.ReactNode;
}

const RouteDetail: React.FC = () => {
  const navigate = useNavigate();
  const { routeId } = useParams<{ routeId: string }>();
  const { user } = useAuth();

  const route = routes.find(
    (item) => item.id === Number(routeId)
  );

  const [expandedSections, setExpandedSections] = useState<string[]>([
    'description'
  ]);

  const [isFavorite, setIsFavorite] = useState(false);

  // Si la ruta no existe
  if (!route) {
    return (
      <IonPage>
        <IonContent className={styles.content}>
          <div className={styles.notFound}>
            <h1>Ruta no encontrada</h1>
            <p>No encontramos la montaña que buscas.</p>

            <button onClick={() => navigate('/explore')}>
              Volver a explorar
            </button>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  // Relacionar cada ruta con su carpeta de fotografías
  const communityFolderByRouteId: Record<number, string> = {
    1: 'laguna-negra',
    2: 'nevado-santa-isabel',
    3: 'cascada-3h',
    4: 'cascada-el-aleman',
    5: 'pico-de-loro'
  };

  const communityFolder = communityFolderByRouteId[route.id];

  // Abrir y cerrar secciones
  const toggleSection = (id: string) => {
    setExpandedSections((previous) =>
      previous.includes(id)
        ? previous.filter((section) => section !== id)
        : [...previous, id]
    );
  };

  // Contenido de las secciones
  const sections: DetailSection[] = [
    {
      id: 'description',
      number: '01',
      title: 'DESCRIPCIÓN',
      content: (
        <p>{route.description}</p>
      )
    },
    {
      id: 'characteristics',
      number: '02',
      title: 'CARACTERÍSTICAS DEL RECORRIDO',
      content: (
        <div className={styles.detailList}>
          <div>
            <span>Distancia</span>
            <strong>{route.distance} km</strong>
          </div>

          <div>
            <span>Desnivel positivo</span>
            <strong>
              +{route.elevation.toLocaleString('es-CO')} m
            </strong>
          </div>

          <div>
            <span>Altitud máxima</span>
            <strong>
              {route.altitude.toLocaleString('es-CO')} m
            </strong>
          </div>

          <div>
            <span>Dificultad</span>
            <strong>{route.difficulty}</strong>
          </div>
        </div>
      )
    },
    {
      id: 'map',
      number: '03',
      title: 'MAPA',
      content: (
        <>
          {route.coordinates && route.coordinates.length > 0 ? (
            <RouteMap coordinates={route.coordinates} />
          ) : (
            <p>
              El mapa de esta ruta estará disponible próximamente.
            </p>
          )}
        </>
      )
    },
    {
      id: 'conditions',
      number: '04',
      title: 'CONDICIONES Y ADVERTENCIAS',
      content: (
        <div className={styles.warningContent}>
          <IonIcon icon={alertCircleOutline} />

          <p>
            Consulta las condiciones climáticas y el estado de
            los senderos antes de realizar el recorrido.
            Lleva suficiente agua y evita ascender durante
            condiciones meteorológicas adversas.
          </p>
        </div>
      )
    },
    {
      id: 'preparation',
      number: '05',
      title: 'PREPARACIÓN Y RECOMENDACIONES',
      content: (
        <ul className={styles.recommendationList}>
          <li>Revisa tu condición física antes de comenzar.</li>
          <li>Consulta el pronóstico del clima.</li>
          <li>Lleva agua y alimentos suficientes.</li>
          <li>Informa a alguien sobre tu recorrido.</li>
          <li>Respeta los senderos y el entorno natural.</li>
        </ul>
      )
    },
    {
      id: 'equipment',
      number: '06',
      title: 'ROPA Y EQUIPAMIENTO',
      content: (
        <ul className={styles.recommendationList}>
          <li>Calzado adecuado para senderismo.</li>
          <li>Ropa cómoda y capas de abrigo.</li>
          <li>Impermeable o protección para la lluvia.</li>
          <li>Protector solar y gorra.</li>
          <li>Botiquín básico y teléfono con batería.</li>
        </ul>
      )
    },
    {
      id: 'community',
      number: '07',
      title: 'GALERÍA DE LA COMUNIDAD',
      content: (
        <CommunityGallery routeFolder={communityFolder} />
      )
    }
  ];

  // Duración estimada
  const estimatedDuration =
    route.difficulty === 'Básico'
      ? '2 – 3 h'
      : route.difficulty === 'Intermedio'
        ? '3 – 5 h'
        : '5 – 6 h';

  // Registrar caminata
  const handleRegisterHike = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    navigate(`/record/${route.id}`);
  };

  return (
    <IonPage>
      <IonContent fullscreen className={styles.content}>
        <div className={styles.page}>

          {/* PORTADA */}
          <section className={styles.hero}>
            <div
              className={styles.heroImage}
              style={{
                backgroundImage: `url(${route.image})`
              }}
            />

            <div className={styles.heroOverlay} />

            <button
              type="button"
              className={styles.backButton}
              onClick={() => navigate('/explore')}
              aria-label="Volver"
            >
              <IonIcon icon={arrowBackOutline} />
            </button>

            <button
              type="button"
              className={styles.favoriteButton}
              onClick={() => setIsFavorite(!isFavorite)}
              aria-label="Guardar ruta"
            >
              <IonIcon
                icon={isFavorite ? bookmark : bookmarkOutline}
              />
            </button>

            <div className={styles.heroInfo}>
              <span className={styles.difficulty}>
                <span />
                {route.difficulty}
              </span>

              <h1>{route.name}</h1>

              <p>
                <IonIcon icon={locationOutline} />
                {route.location}
              </p>
            </div>
          </section>

          {/* ESTADÍSTICAS DE LA RUTA */}
          <section className={styles.routeStats}>
            <div className={styles.stat}>
              <strong>
                {route.distance}<small> km</small>
              </strong>
              <span>DISTANCIA</span>
            </div>

            <div className={styles.stat}>
              <strong>
                +{route.elevation.toLocaleString('es-CO')}
                <small> m</small>
              </strong>
              <span>DESNIVEL</span>
            </div>

            <div className={styles.stat}>
              <strong>
                {route.altitude.toLocaleString('es-CO')}
                <small> m</small>
              </strong>
              <span>ALTITUD</span>
            </div>

            <div className={styles.statDifficulty}>
              <IonIcon icon={trendingUpOutline} />
              <span>{route.difficulty.toUpperCase()}</span>
            </div>
          </section>

          <p className={styles.disclaimer}>
            Datos demostrativos. Verifica la información antes
            de planificar un ascenso real.
          </p>

          {/* SECCIONES DESPLEGABLES */}
          <section className={styles.sections}>
            {sections.map((section) => {
              const isExpanded = expandedSections.includes(section.id);

              return (
                <article
                  key={section.id}
                  className={`${styles.accordion} ${
                    isExpanded ? styles.accordionExpanded : ''
                  }`}
                >
                  <button
                    type="button"
                    className={styles.accordionHeader}
                    onClick={() => toggleSection(section.id)}
                    aria-expanded={isExpanded}
                  >
                    <span className={styles.sectionNumber}>
                      {section.number}
                    </span>

                    <h2>{section.title}</h2>

                    <span className={styles.chevron}>
                      <IonIcon
                        icon={
                          isExpanded
                            ? chevronUpOutline
                            : chevronDownOutline
                        }
                      />
                    </span>
                  </button>

                  {isExpanded && (
                    <div className={styles.accordionContent}>
                      {section.content}
                    </div>
                  )}
                </article>
              );
            })}
          </section>

          {/* COMENTARIOS EN TIEMPO REAL */}
          <RouteComments routeId={route.id} />

          <div className={styles.bottomSpace} />

        </div>
      </IonContent>

      {/* BARRA INFERIOR */}
      <div className={styles.bottomBar}>
        <div className={styles.duration}>
          <span>DURACIÓN</span>
          <strong>{estimatedDuration}</strong>
        </div>

        <button
          type="button"
          className={styles.recordButton}
          onClick={handleRegisterHike}
        >
          <IonIcon icon={footstepsOutline} />
          Registrar caminata
        </button>
      </div>

      <BottomNavigation />
    </IonPage>
  );
};

export default RouteDetail;
