// src/sections/DeliverySection.jsx
import styles from './DeliverySection.module.css'; // Імпортуємо файл стилів

// === Вбудовані іконки (БЕЗ РОЗМІРУ) ===
const IconDeliveryTruck = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 3H15V11H17.59C17.85 11 18.09 11.12 18.25 11.32L22.25 16.32C22.42 16.53 22.5 16.79 22.5 17.06V19.5C22.5 20.05 22.05 20.5 21.5 20.5H21C20.45 20.5 20 20.05 20 19.5V18.5H19C18.45 18.5 18 18.05 18 17.5V16.1L15 13H1V3ZM3 5V11H13V5H3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5.5 18.5C6.32843 18.5 7 17.8284 7 17C7 16.1716 6.32843 15.5 5.5 15.5C4.67157 15.5 4 16.1716 4 17C4 17.8284 4.67157 18.5 5.5 18.5Z" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M16.5 18.5C17.3284 18.5 18 17.8284 18 17C18 16.1716 17.3284 15.5 16.5 15.5C15.6716 15.5 15 16.1716 15 17C15 17.8284 15.6716 18.5 16.5 18.5Z" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const IconCalendar = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 4H5C3.89543 4 3 4.89543 3 6V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V6C21 4.89543 20.1046 4 19 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 2V6M8 2V6M3 10H21M7 14H7.009M12 14H12.009M17 14H17.009M7 18H7.009M12 18H12.009M17 18H17.009" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconPayment = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 12.27V6.5C21 5.39543 20.1046 4.5 19 4.5H5C3.89543 4.5 3 5.39543 3 6.5V17.5C3 18.6046 3.89543 19.5 5 19.5H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 9.5H21M7 14.5H10M17.5 14.5C17.5 16.7091 15.7091 18.5 13.5 18.5C11.2909 18.5 9.5 16.7091 9.5 14.5C9.5 12.2909 11.2909 10.5 13.5 10.5C15.7091 10.5 17.5 12.2909 17.5 14.5Z" stroke="currentColor" strokeWidth="1.S" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21.5 18C21.5 19.3807 20.3807 20.5 19 20.5C17.6193 20.5 16.5 19.3807 16.5 18C16.5 16.6193 17.6193 15.5 19 15.5C20.3807 15.5 21.5 16.6193 21.5 18Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);


export default function DeliverySection() {
  return (
    // id="delivery-section" - це наш якір для скролу
    <section id="delivery-section" className={styles.deliverySection}>
      <div className="container">
        {/* === Заголовок === */}
        <h2 className={styles.mainTitle}>Оплата і доставка</h2>
        <h3 className={styles.subTitle}>в інтернет-магазині "Вівадзен"</h3>

        {/* === Сітка з 3-х колонок === */}
        <div className={styles.grid}>
          
          {/* Колонка 1 */}
          <div className={styles.gridItem}>
            <div className={styles.iconWrapper}>
              <IconDeliveryTruck />
            </div>
            <h4 className={styles.itemTitle}>Безкоштовна доставка</h4>
            <p>
              Доставка Новою поштою.
              При замовленні від 3000 грн — доставка безкоштовна.
            </p>
          </div>

          {/* Колонка 2 */}
          <div className={styles.gridItem}>
            <div className={styles.iconWrapper}>
              <IconCalendar />
            </div>
            <h4 className={styles.itemTitle}>Графік роботи</h4>
            <p>
              Пн – Пт з 10:00 до 17:00
              (для відправки в цей же день, зробіть замовлення до 16:30)
            </p>
          </div>

          {/* Колонка 3 */}
          <div className={styles.gridItem}>
            <div className={styles.iconWrapper}>
              <IconPayment />
            </div>
            <h4 className={styles.itemTitle}>Оплата</h4>
            {/* Використовуємо список <ul> для кращого форматування */}
            <ul className={styles.paymentList}>
              <li>на рахунок ТОВ "Вівадзен"</li>
              <li>миттєво карткою на сайті</li>
              <li>післяплатою при отриманні</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}