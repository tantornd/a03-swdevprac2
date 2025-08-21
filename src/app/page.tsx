import Banner from '@/components/Banner';
import Card from '@/components/Card';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Banner />
      <main className={styles.main}>
        <section className={styles.venueSection}>
          <h2 className={styles.sectionTitle}>Featured Venue</h2>
          <div className={styles.cardContainer}>
            <Card
              title="Paradis Ballroom"
              description="Experience luxury and elegance in our stunning Grand Ballroom. Perfect for weddings, corporate events, and grand celebrations."
              imageSrc="/venue-ballroom.jpg"
              imageAlt="Elegant grand ballroom with crystal chandeliers"
              location="Eldian Empire"
              capacity="Up to 500 guests"
              price="From ฿150,000"
            />
          </div>
        </section>
      </main>
    </div>
  );
}