// src/components/OrderSuccessModal.jsx
import styles from './OrderSuccessModal.module.css'; 

// Іконки
const IconClose = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IconCheckmark = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 6L9 17L4 12" stroke="#4a5c48" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);


export default function OrderSuccessModal({ orderDetails, onClose }) {
  
  if (!orderDetails) return null;

  // Визначення назви оплати
  const paymentText = orderDetails.paymentMethod === 'cod' 
    ? 'Наложений платіж' 
    : 'Оплата Monobank (онлайн)';
    
  // Визначення номера замовлення
  const orderNumber = orderDetails.orderId || '—';

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        
        <button className={styles.closeButton} onClick={onClose}>
          <IconClose />
        </button>

        <div className={styles.successBlock}>
            <div className={styles.iconWrapper}>
                <IconCheckmark />
            </div>
            
            <h2 className={styles.title}>Ваше замовлення успішно оформлено!</h2>
            
            <p className={styles.message}>
                Дякуємо за довіру! Ми вже почали обробку Вашого замовлення.
            </p>

            <div className={styles.summary}>
                <p>Номер замовлення: <strong>#{orderNumber}</strong></p>
                <p>Загальна сума: <strong>{orderDetails.totalPrice} грн.</strong></p>
                <p>Спосіб оплати: <strong>{paymentText}</strong></p>
            </div>
            
            {orderDetails.paymentMethod === 'cod' && (
                <p className={styles.info}>
                    Менеджер зв'яжеться з Вами протягом робочого дня для підтвердження деталей доставки "Новою Поштою".
                </p>
            )}

            <button onClick={onClose} className={styles.continueButton}>
                Продовжити покупки
            </button>
        </div>
      </div>
    </div>
  );
}