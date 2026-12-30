import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>Rental &amp; PG Finder — Diploma CSE Final Year Project</span>
        <span>Rooms, Flats &amp; PGs across Indian cities</span>
      </div>
    </footer>
  );
}
