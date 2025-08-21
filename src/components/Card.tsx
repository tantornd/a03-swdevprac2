import Image from 'next/image';
import styles from './card.module.css';

interface CardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  location?: string;
  capacity?: string;
  price?: string;
}

export default function Card({ 
  title, 
  description, 
  imageSrc, 
  imageAlt,
  location,
  capacity,
}: CardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.cardImageContainer}>
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{description}</p>
        <div className={styles.cardDetails}>
          {location && (
            <div className={styles.detailItem}>
              <span className={styles.detailText}>{location}</span>
            </div>
          )}
          {capacity && (
            <div className={styles.detailItem}>
              <span className={styles.detailText}>{capacity}</span>
            </div>
          )}
        </div>
        <button className={styles.cardButton}>View Details</button>
      </div>
    </div>
  );
}