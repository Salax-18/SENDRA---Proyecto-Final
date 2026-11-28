
import { useState } from 'react';

import {
  IonContent,
  IonPage,
  IonButton,
  IonIcon,
  IonImg,
  IonSpinner
} from '@ionic/react';

import {
  cameraOutline,
  imagesOutline,
  closeCircleOutline,
  arrowBackOutline
} from 'ionicons/icons';

import { Camera} from '@capacitor/camera';

import { useNavigate } from 'react-router-dom';

import styles from './Camera.module.scss';

const CameraPage: React.FC = () => {
  const navigate = useNavigate();

  const [photo, setPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Abrir cámara o galería
 
type PhotoSource = 'camera' | 'gallery';

const handleSelectPhoto = async (source: PhotoSource) => {
  setLoading(true);
  setError('');

  try {
    let imageWebPath: string | undefined;

    if (source === 'camera') {
      const image = await Camera.takePhoto({
        quality: 85
      });

      imageWebPath = image.webPath;
    } else {
      const { results } = await Camera.chooseFromGallery({
        quality: 85,
        limit: 1
      });

      imageWebPath = results[0]?.webPath;
    }

    if (imageWebPath) {
      setPhoto(imageWebPath);
    } else {
      setError('No fue posible cargar la fotografía.');
    }
  } catch (err) {
    console.error('Error al seleccionar fotografía:', err);
    setError('No fue posible acceder a la imagen. Inténtalo nuevamente.');
  } finally {
    setLoading(false);
  }
};

  return (
    <IonPage>
      <IonContent fullscreen className={styles.content}>
        <div className={styles.page}>

          {/* ENCABEZADO */}
          <header className={styles.header}>
            <button
              type="button"
              className={styles.backButton}
              onClick={() => navigate(-1)}
              aria-label="Volver"
            >
              <IonIcon icon={arrowBackOutline} />
            </button>

            <div>
              <span className={styles.eyebrow}>SENDRA EXPERIENCE</span>
              <h1>Mis fotografías</h1>
              <p>Captura los momentos de cada camino.</p>
            </div>
          </header>

          {/* VISTA PREVIA */}
          <section className={styles.preview}>
            {loading ? (
              <div className={styles.loading}>
                <IonSpinner name="crescent" />
                <p>Preparando imagen...</p>
              </div>
            ) : photo ? (
              <div className={styles.imageContainer}>
                <IonImg
                  src={photo}
                  alt="Fotografía seleccionada para SENDRA"
                />

                <button
                  type="button"
                  className={styles.removeButton}
                  onClick={() => setPhoto(null)}
                  aria-label="Quitar fotografía"
                >
                  <IonIcon icon={closeCircleOutline} />
                </button>
              </div>
            ) : (
              <div className={styles.emptyPreview}>
                <div className={styles.cameraIcon}>
                  <IonIcon icon={cameraOutline} />
                </div>

                <h2>Tu próxima aventura</h2>
                <p>
                  Las mejores experiencias merecen
                  ser recordadas.
                </p>
              </div>
            )}
          </section>

          {/* OPCIONES */}
          <section className={styles.actions}>
            <h2>Agregar fotografía</h2>

            <button
              type="button"
              className={styles.actionButton}
            onClick={() => handleSelectPhoto('camera')}
              disabled={loading}
            >
              <span className={styles.actionIcon}>
                <IonIcon icon={cameraOutline} />
              </span>

              <span>
                <strong>Tomar fotografía</strong>
                <small>Usar la cámara del dispositivo</small>
              </span>
            </button>

            <button
              type="button"
              className={styles.actionButton}
          onClick={() => handleSelectPhoto('gallery')}
              disabled={loading}
            >
              <span className={styles.actionIcon}>
                <IonIcon icon={imagesOutline} />
              </span>

              <span>
                <strong>Elegir de la galería</strong>
                <small>Seleccionar una imagen existente</small>
              </span>
            </button>
          </section>

          {error && (
            <p className={styles.error}>{error}</p>
          )}

          {/* ESTADO DE LA FOTOGRAFÍA */}
          {photo && (
            <div className={styles.selectedMessage}>
              Fotografía seleccionada correctamente.
              <p>
                Próximamente podrás asociarla a una caminata
                y guardarla en tu colección.
              </p>
            </div>
          )}

          <div className={styles.bottomSpace} />

        </div>
      </IonContent>
    </IonPage>
  );
};

export default CameraPage;
