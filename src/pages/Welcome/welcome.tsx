
import { IonPage, IonContent } from '@ionic/react';
import { useNavigate} from 'react-router-dom';
import styles from './Welcome.module.scss';

import welcomeVideo from '../../assets/Videos/14728519_2160_3840_24fps.mp4';
import sendraLogo from '../../assets/images/sendra-logo.png';

const Welcome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <IonPage>
      <IonContent fullscreen className={styles.welcomeContent}>
        <div className={styles.welcomeContainer}>

          <video
            className={styles.backgroundVideo}
            src={welcomeVideo}
            autoPlay
            muted
            loop
            playsInline
          />

          <div className={styles.overlay} />

          <header className={styles.brand}>
  <img
    src={sendraLogo}
    alt="Logo SENDRA"
    className={styles.brandLogo}
  />

  <span className={styles.brandName}>SENDERISMO . MONTAÑA . AVENTURA</span>
</header>

          <main className={styles.welcomeInfo}>
            <h1>SENDRA</h1>

            <p className={styles.tagline}>
              «Cada camino te acerca a
              <br />
              una nueva cumbre».
            </p>

            <button
              className={styles.discoverButton}
              onClick={() => navigate('/explore')}
            >
              Descubrir <span>→</span>
            </button>

            <p className={styles.loginText}>
              Puedes explorar rutas sin crear una cuenta.
              {' '}
              <button onClick={() => navigate('/login')}>
                Iniciar sesión
              </button>
            </p>
          </main>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Welcome;
