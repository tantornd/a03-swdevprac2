import Image from 'next/image';
import styles from './banner.module.css';

export default function Banner() {
  return (
    <div className={styles.banner}>
      <div className={styles.bannerImage}>
        <Image
          src="/banner-venue.jpg"
          alt="Elegant venue space"
          fill
          priority
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className={styles.bannerContent}>
        <h1 className={styles.bannerTitle}>where every event finds its venue</h1>
        <br></br>
        <p className={styles.bannerDescription}>
          Discover the perfect space for your special moments. From intimate gatherings 
          to grand celebrations, we offer exceptional venues tailored to make your event 
          unforgettable.
        </p>
      </div>
    </div>
  );
}