// src/sections/HeroSection.jsx
import styles from './HeroSection.module.css'; // (Створимо цей файл наступним)

export default function HeroSection() {
  return (
    // id="hero" - якір для логотипу
    <section id="hero" className={`container ${styles.heroContainer}`}>
      <div className={styles.heroSection}>
        <span className={styles.heroBrandName}>VIVADZEN</span>
        <h1>Це більше, ніж магазин.</h1>
        <p className={styles.subtitle}>
          Це філософія і спільнота людей, які вірять у силу природи.
        </p>
      </div>
      <div className={styles.introText}>
        <p>
          Ми зібрали продукти, які допомагають підтримувати здоровий спосіб життя і гармонію тіла і розуму:
        </p>
      </div>
    </section>
  );
}