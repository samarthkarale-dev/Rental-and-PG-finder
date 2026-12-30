import { useState } from 'react';
import { Building2 } from 'lucide-react';
import styles from './ImageGallery.module.css';

export function ImageGallery({ images = [], title }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className={styles.main}>
        <Building2 size={44} aria-label="No photos uploaded" />
      </div>
    );
  }

  const current = images[selectedIndex] || images[0];

  return (
    <div className={styles.wrapper}>
      <div className={styles.main}>
        <img src={current.file_path} alt={title} className={styles.mainImg} />
      </div>

      {images.length > 1 && (
        <div className={styles.thumbs}>
          {images.map((img, index) => (
            <button
              key={img.id}
              type="button"
              className={`${styles.thumbBtn} ${index === selectedIndex ? styles.thumbActive : ''}`}
              onClick={() => setSelectedIndex(index)}
              aria-label={`View photo ${index + 1}`}
            >
              <img src={img.file_path} alt="" className={styles.thumbImg} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
