
import { useState } from 'react';
import { IonPage, IonContent, IonIcon } from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import {

  searchOutline,
  optionsOutline,
  closeOutline
} from 'ionicons/icons';

import styles from './Explore.module.scss';
import sendraLogo from '../../assets/images/sendra-logo.png';
import { useAuth } from '../../context/AuthContext';
import BottomNavigation from '../../components/navigation/BottomNavigation';


import RouteCard from '../../components/routes/RouteCard/RouteCard';
import { routes } from '../../data/routes';

const difficulties = [
  'Todas',
  'Principiante',
  'Intermedio',
  'Avanzado'
];



const Explore: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const isAuthenticated = !!user;
  const [selectedDifficulty, setSelectedDifficulty] = useState('Todas');
  const [searchText, setSearchText] = useState('');
  const [favorites, setFavorites] = useState<number[]>([]);

  // Estado de la ventana de invitación
  const [showJoinModal, setShowJoinModal] = useState(false);

  // Guardar o quitar una ruta de favoritos
  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id]
    );
  };

  // Comprobar si el usuario puede guardar favoritos
  const handleFavoriteAttempt = (id: number) => {
  if (loading) return;

  if (!isAuthenticated) {
    setShowJoinModal(true);
    return;
  }

  toggleFavorite(id);
};

  // Filtrar las rutas por dificultad y búsqueda
  const filteredRoutes = routes.filter((route) => {
    let routeDifficulty = '';

    if (route.difficulty === 'Básico') {
      routeDifficulty = 'Principiante';
    } else if (route.difficulty === 'Intermedio') {
      routeDifficulty = 'Intermedio';
    } else if (
      route.difficulty === 'Intermedio-alto' ||
      route.difficulty === 'Medio-alto' ||
      route.difficulty === 'Alto'
    ) {
      routeDifficulty = 'Avanzado';
    }

    const matchesDifficulty =
      selectedDifficulty === 'Todas' ||
      routeDifficulty === selectedDifficulty;

    const matchesSearch =
      route.name.toLowerCase().includes(searchText.toLowerCase()) ||
      route.location.toLowerCase().includes(searchText.toLowerCase());

    return matchesDifficulty && matchesSearch;
  });

  return (
    <IonPage>
      <IonContent fullscreen className={styles.exploreContent}>
        <div className={styles.exploreContainer}>

          {/* ENCABEZADO */}
          <header className={styles.header}>
            <div className={styles.greeting}>
              <img
                src={sendraLogo}
                alt="Logo SENDRA"
                className={styles.mountainLogo}
              />
              <span>HOLA, EXPLORADOR</span>
            </div>

          </header>

          {/* TÍTULO */}
          <section className={styles.intro}>
            <h1>EXPLORAR</h1>
            <p>¿A qué cumbre quieres llegar hoy?</p>
          </section>

          {/* BUSCADOR */}
          <div className={styles.searchContainer}>
            <IonIcon icon={searchOutline} />

            <input
              type="text"
              placeholder="Buscar montaña, lugar o región"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </div>

          {/* FILTROS */}
          <div className={styles.filters}>
            <button
              className={styles.filterSettings}
              type="button"
            >
              <IonIcon icon={optionsOutline} />
            </button>

            {difficulties.map((difficulty) => (
              <button
                key={difficulty}
                type="button"
                className={
                  selectedDifficulty === difficulty
                    ? styles.activeFilter
                    : styles.filterButton
                }
                onClick={() => setSelectedDifficulty(difficulty)}
              >
                {difficulty}
              </button>
            ))}
          </div>

          {/* CATÁLOGO DE RUTAS */}
          <section className={styles.routesSection}>
            <div className={styles.routesHeader}>
              <strong>{filteredRoutes.length} rutas</strong>
            </div>

            <div className={styles.routesList}>
  {filteredRoutes.map((route) => (
    <RouteCard
      key={route.id}
      route={route}
      isFavorite={favorites.includes(route.id)}
      onToggleFavorite={handleFavoriteAttempt}
      onClick={(id) => navigate(`/route/${id}`)}
    />
  ))}
</div>
          </section>

        </div>

        {/* VENTANA ÚNETE A LA CORDADA */}
        {showJoinModal && (
          <div
            className={styles.joinOverlay}
            onClick={() => setShowJoinModal(false)}
          >
            <div
              className={styles.joinModal}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className={styles.closeModal}
                onClick={() => setShowJoinModal(false)}
                aria-label="Cerrar ventana"
              >
                <IonIcon icon={closeOutline} />
              </button>

              <div className={styles.modalHandle} />

              <div className={styles.joinIcon}>
                <svg
                  viewBox="0 0 64 64"
                  width="64"
                  height="64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 49 L25 15 L36 34 L43 22 L59 49" />
                  <path d="M17 49 L29 31 L36 40" strokeDasharray="3 5" />
                </svg>
              </div>

              <h2>¡ÚNETE A LA AVENTURA!</h2>

              <p>
                Crea una cuenta para guardar tus rutas favoritas
                y planear tus próximos ascensos.
              </p>

              <button
                type="button"
                className={styles.createAccountButton}
                onClick={() => navigate('/register')}
              >
                Crear cuenta
              </button>

              <button
                type="button"
                className={styles.loginButton}
                onClick={() => navigate('/login')}
              >
                Ya tengo cuenta
              </button>

            </div>
          </div>
        )}

      </IonContent>
          <BottomNavigation />

    </IonPage>
  );
};

export default Explore;
