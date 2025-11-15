// src/components/ContactsModal.jsx
import styles from './ContactsModal.module.css'; // (Створимо цей файл наступним)

// === Нові SVG-іконки ===
const IconClose = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconBuilding = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 21H21M5 21V7L13 3V21M19 21V11L13 8M9 9V9.01M9 12V12.01M9 15V15.01M9 18V18.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconFileText = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 2V8H20M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconLocation = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z" fill="currentColor"/>
  </svg>
);
const IconEmail = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);


// `onClose` - це функція, яку ми отримуємо з App.jsx
export default function ContactsModal({ onClose }) {
  return (
    // "Затемнення" (Overlay)
    // Натискання на нього також закриває вікно
    <div className={styles.modalOverlay} onClick={onClose}>
      
      {/* Cаме вікно */}
      {/* e.stopPropagation() - щоб натискання на вікно не закривало його */}
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        
        {/* Анімована кнопка закриття */}
        <button className={styles.closeButton} onClick={onClose}>
          <IconClose />
        </button>

        <h2 className={styles.title}>Контакти</h2>

        {/* Список інформації */}
        <ul className={styles.infoList}>
          <li className={styles.infoItem}>
            <span className={styles.infoIcon}><IconBuilding /></span>
            <span className={styles.infoText}>ТОВ «ВІВАДЗЕН»</span>
          </li>
          <li className={styles.infoItem}>
            <span className={styles.infoIcon}><IconFileText /></span>
            <span className={styles.infoText}>ІНН 46119449</span>
          </li>
          <li className={styles.infoItem}>
            <span className={styles.infoIcon}><IconLocation /></span>
            <span className={styles.infoText}>пр. Лужевського 14, офіс 1, Київ</span>
          </li>
          <li className={styles.infoItem}>
            <span className={styles.infoIcon}><IconPhone /></span>
            <span className={styles.infoText}>+38 (095) 777-90-50</span>
          </li>
          <li className={styles.infoItem}>
            <span className={styles.infoIcon}><IconEmail /></span>
            <span className={styles.infoText}>vivadzen.com.ua@gmail.com</span>
          </li>
        </ul>

      </div>
    </div>
  );
}