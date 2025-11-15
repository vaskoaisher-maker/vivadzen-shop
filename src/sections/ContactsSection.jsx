import styles from './PlaceholderSection.module.css'; // Використовуємо ОДИН файл стилів

export default function ContactsSection() {
  return (
    <section id="contacts-section" className={`${styles.placeholderSection} ${styles.offWhite}`}>
      <div className="container">
        <h2>Контакти</h2>
        <p>Тут буде адреса і телефон...</p>
      </div>
    </section>
  );
}