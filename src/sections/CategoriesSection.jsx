// src/sections/CategoriesSection.jsx
import styles from './CategoriesSection.module.css'; // (Створимо цей файл наступним)
import { Link as ScrollLink } from 'react-scroll'; // Імпортуємо скрол-лінк

// Вбудовані SVG іконки
const IconTea = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19.98 6.019c-.06-1.48-1.26-2.68-2.74-2.74C16.03 3.199 15 3 15 3H9c0 0-1.03.199-2.24.279c-1.48.06-2.68 1.26-2.74 2.74C4.001 7.23 4 8.25 4 8.25V11c0 2.21 1.79 4 4 4h1c.552 0 1 .448 1 1v5h2v-5c0-.552.448-1 1-1h1c2.21 0 4-1.79 4-4V8.25c0 0 .001-1.02-.02-2.231M6 8.25c0-.131.001-.261.01-.387c.05-1.16 1-2.11 2.16-2.16c.126-.009.256-.01.387-.01H15c.131 0 .261.001.387.01c1.16.05 2.11 1 2.16 2.16c.009.126.01.256.01.387V11c0 1.103-.897 2-2 2h-1V9H8c-1.103 0-2-.897-2-2V8.25Z" /></svg> );
const IconCoffee = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17.5 4.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5s1.5-.67 1.5-1.5S18.33 4.5 17.5 4.5m-5 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5s1.5-.67 1.5-1.5S13.33 4.5 12.5 4.5m-5 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5s1.5-.67 1.5-1.5S8.33 4.5 7.5 4.5M4 19.5v-11c0-2.21 1.79-4 4-4h8c2.21 0 4 1.79 4 4v11c0 2.21-1.79 4-4 4H8c-2.21 0-4-1.79-4-4m4-11h8v11h-8z" /></svg> );
const IconSuperfood = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2C9.28 2 7 4.28 7 7c0 1.48.65 2.8 1.69 3.76L4 16.17V20h16v-3.83l-4.69-5.41C16.35 9.8 17 8.48 17 7c0-2.72-2.28-5-5-5m0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3s-3-1.34-3-3s1.34-3 3-3m-4.31 8.59L12 17l4.31-4.41C15.5 12.21 14.32 12 13 12h-2c-1.32 0-2.5.21-3.31.59Z" /></svg> );

export default function CategoriesSection() {
  
  // Налаштування для скролу
  const scrollProps = {
    smooth: true,
    offset: -80, // Відступ (висота хедера)
    duration: 500
  };

  return (
    <section className={`container ${styles.categoriesSection}`}>
      <div className={styles.categories}>
        
        {/* Картка-посилання, яка скролить до секції чаю */}
        <ScrollLink to="tea-section" {...scrollProps} className={styles.categoryCardLink}>
          <div className={styles.categoryCard}>
            <IconTea className={`${styles.categoryIcon} ${styles.iconTea}`} />
            <h2>ЧАЇ</h2>
            <p>
              Трав’яні та органічні чаї — від класичних зборів до унікальних
              комбінацій.
            </p>
          </div>
        </ScrollLink>
        
        {/* Картка-посилання, яка скролить до секції кави */}
        <ScrollLink to="coffee-section" {...scrollProps} className={styles.categoryCardLink}>
          <div className={styles.categoryCard}>
            <IconCoffee className={`${styles.categoryIcon} ${styles.iconCoffee}`} />
            <h2>КАВА</h2>
            <p>
              Органічна кава — натуральна, ароматна, з різних
              куточків світу.
            </p>
          </div>
        </ScrollLink>
        
        {/* Картка-посилання, яка скролить до секції суперфудів */}
        <ScrollLink to="superfood-section" {...scrollProps} className={styles.categoryCardLink}>
          <div className={styles.categoryCard}>
            <IconSuperfood className={`${styles.categoryIcon} ${styles.iconSuperfood}`} />
            <h2>СУПЕРФУДИ</h2>
            <p>
              Насіння, ягоди, та порошки з високим
              вмістом поживних речовин.
            </p>
          </div>
        </ScrollLink>

      </div>
    </section>
  );
}