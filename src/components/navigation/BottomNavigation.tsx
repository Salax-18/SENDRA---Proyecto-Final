
import { IonIcon } from '@ionic/react';
import {
  compassOutline,
  trendingUpOutline,
  personOutline
} from 'ionicons/icons';
import { useLocation, useNavigate } from 'react-router-dom';

import styles from './BottomNavigation.module.scss';

const navigationItems = [
  {
    label: 'Explorar',
    path: '/explore',
    icon: compassOutline
  },
  {
    label: 'Mi progreso',
    path: '/progress',
    icon: trendingUpOutline
  },
  {
    label: 'Mi perfil',
    path: '/profile',
    icon: personOutline
  }
];

const BottomNavigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className={styles.bottomNavigation}>
      {navigationItems.map((item) => {
        const isActive = location.pathname === item.path;

        return (
          <button
            key={item.path}
            type="button"
            className={`${styles.navItem} ${
              isActive ? styles.active : ''
            }`}
            onClick={() => navigate(item.path)}
            aria-current={isActive ? 'page' : undefined}
          >
            <IonIcon icon={item.icon} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNavigation;
