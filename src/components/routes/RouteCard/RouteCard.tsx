
import { IonIcon } from '@ionic/react';
import {
  bookmarkOutline,
  bookmark,
   footstepsOutline,
  trendingUpOutline,
  locateOutline
} from 'ionicons/icons';

import styles from './RouteCard.module.scss';

export interface RouteData {
  id: number;
  name: string;
  location: string;
  difficulty: string;
  distance: number;
  elevation: number;
  altitude: number;
  image: string;
  description: string;
  coordinates?: {
  latitude: number;
  longitude: number;
}[];
}

interface RouteCardProps {
  route: RouteData;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onClick?: (id: number) => void;
}

const RouteCard: React.FC<RouteCardProps> = ({
  route,
  isFavorite,
  onToggleFavorite,
  onClick
}) => {
  return (
    <article
  className={styles.routeCard}
  onClick={() => onClick?.(route.id)}
>
  <div
    className={styles.routeImage}
    style={{ backgroundImage: `url(${route.image})` }}
  />

  <div className={styles.imageOverlay} />

      <span className={styles.difficulty}>
        <span className={styles.difficultyDot} />
        {route.difficulty}
      </span>

      <button
        className={styles.favoriteButton}
        onClick={(event) => {
          event.stopPropagation();
          onToggleFavorite(route.id);
        }}
        aria-label={
          isFavorite
            ? 'Quitar de favoritos'
            : 'Guardar en favoritos'
        }
      >
        <IonIcon
          icon={isFavorite ? bookmark : bookmarkOutline}
        />
      </button>

      <div className={styles.routeInfo}>
        <span className={styles.location}>
          <span>⌖</span>
          {route.location}
        </span>

        <h2>{route.name}</h2>

        <div className={styles.routeStats}>
  <span>
    <IonIcon icon={footstepsOutline} />
    {route.distance} km
  </span>

  <span>
    <IonIcon icon={trendingUpOutline} />
    +{route.elevation} m
  </span>

  <span>
    <IonIcon icon={locateOutline} />
    {route.altitude.toLocaleString('es-CO')} m
  </span>
</div>
      </div>

    </article>
  );
};

export default RouteCard;
