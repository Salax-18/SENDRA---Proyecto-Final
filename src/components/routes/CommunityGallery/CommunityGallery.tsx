
import { useState } from 'react';

import { IonIcon } from '@ionic/react';
import {
  cameraOutline,
  closeOutline,
  chevronBackOutline,
  chevronForwardOutline
} from 'ionicons/icons';

import { getRouteCommunityPhotos } from '../../../data/communityPhotos';

import styles from './CommunityGallery.module.scss';

interface CommunityGalleryProps {
  routeFolder: string;
}

const CommunityGallery: React.FC<CommunityGalleryProps> = ({
  routeFolder
}) => {
  const photos = getRouteCommunityPhotos(routeFolder);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto =
    selectedIndex !== null ? photos[selectedIndex] : null;

  const showPrevious = () => {
    if (selectedIndex === null || photos.length === 0) return;

    setSelectedIndex(
      (selectedIndex - 1 + photos.length) % photos.length
    );
  };

  const showNext = () => {
    if (selectedIndex === null || photos.length === 0) return;

    setSelectedIndex((selectedIndex + 1) % photos.length);
  };

  return (
    <div className={styles.container}>
      <div className={styles.intro}>
        <div>
          <h3>Momentos de la ruta</h3>
          <p>Descubre las experiencias de otros senderistas.</p>
        </div>

        <span className={styles.photoCount}>
          {photos.length} fotos
        </span>
      </div>

      {photos.length > 0 ? (
        <>
          <div className={styles.carousel}>
            {photos.map((photo, index) => (
              <button
                type="button"
                key={photo.id}
                className={styles.photoCard}
                onClick={() => setSelectedIndex(index)}
                aria-label={`Ver fotografía de ${photo.author}`}
              >
                <img
                  src={photo.image}
                  alt={`Fotografía de la ruta compartida por ${photo.author}`}
                  loading="lazy"
                />

                <div className={styles.photoInfo}>
                  <strong>{photo.author}</strong>
                  <span>{photo.date}</span>
                </div>
              </button>
            ))}
          </div>

          <p className={styles.scrollHint}>
            Desliza para descubrir más fotografías
          </p>
        </>
      ) : (
        <div className={styles.empty}>
          <IonIcon icon={cameraOutline} />
          <p>Aún no hay fotografías para esta ruta.</p>
        </div>
      )}

      {/* VISUALIZACIÓN AMPLIADA */}
      {selectedPhoto && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Fotografía ampliada"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => setSelectedIndex(null)}
            aria-label="Cerrar fotografía"
          >
            <IonIcon icon={closeOutline} />
          </button>

          {photos.length > 1 && (
            <button
              type="button"
              className={`${styles.navigationButton} ${styles.previousButton}`}
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Fotografía anterior"
            >
              <IonIcon icon={chevronBackOutline} />
            </button>
          )}

          <div
            className={styles.lightboxContent}
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedPhoto.image}
              alt={`Fotografía compartida por ${selectedPhoto.author}`}
            />

            <div className={styles.lightboxInfo}>
              <strong>{selectedPhoto.author}</strong>
              <span>{selectedPhoto.date}</span>
            </div>
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              className={`${styles.navigationButton} ${styles.nextButton}`}
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Fotografía siguiente"
            >
              <IonIcon icon={chevronForwardOutline} />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default CommunityGallery;
