import styles from './PlaceholderSection.module.css'; // Використовуємо ОДИН файл стилів

export default function OfferSection() {
  return (
    <section id="offer-section" className={styles.placeholderSection}>
      <div className="container">
        <h2>Публічна Оферта</h2>
        <p>Тут буде текст оферти...</p>
      </div>
    </section>
  );
}