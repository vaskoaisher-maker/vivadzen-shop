// src/components/EditProductModal.jsx
import styles from './EditProductModal.module.css'; // (Створимо цей файл наступним)
import ProductForm from './ProductForm.jsx'; // Ми перевикористаємо нашу форму

// Іконка закриття
const IconClose = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// `productToEdit` - товар, який ми редагуємо
// `onClose` - функція, щоб закрити вікно
// `onProductUpdated` - функція, щоб оновити список товарів
export default function EditProductModal({ productToEdit, onClose, onProductUpdated }) {
  
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        
        <button className={styles.closeButton} onClick={onClose}>
          <IconClose />
        </button>

        <h2 className={styles.title}>Редагувати товар</h2>
        
        <div className={styles.formContainer}>
          <ProductForm 
            // === КЛЮЧОВИЙ МОМЕНТ ===
            // Передаємо існуючий товар у форму
            productToEdit={productToEdit} 
            // Передаємо функцію, яка виконається ПІСЛЯ успішного оновлення
            onFormSubmitSuccess={() => {
              onProductUpdated(); // Оновлюємо список в ProductList
              onClose(); // Закриваємо модальне вікно
            }}
          />
        </div>
        
      </div>
    </div>
  );
}