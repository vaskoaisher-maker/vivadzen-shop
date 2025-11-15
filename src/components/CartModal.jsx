// src/components/CartModal.jsx
import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import styles from './CartModal.module.css'; 
import OrderSuccessModal from './OrderSuccessModal.jsx';

// URL нашого API для оформлення замовлення
const API_URL_CREATE_ORDER_COD = 'https://food-court.store/vivaldi/create-order.php';
const API_URL_CREATE_ORDER_MONO = 'https://food-court.store/vivaldi/mono-checkout.php'; 

// === Іконки ===
const IconClose = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IconTrash = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 7H20M10 11V17M14 11V17M5 7L6 19C6 20.1046 6.89543 21 8 21H16C17.1046 21 18 20.1046 18 19L19 7M9 7V4C9 3.44772 9.44772 3 10 3H14C14.5523 3 15 3.44772 15 4V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconMono = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 6V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const IconCod = () => ( // Cash on Delivery
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 3H15V11H17.59C17.85 11 18.09 11.12 18.25 11.32L22.25 16.32C22.42 16.53 22.5 16.79 22.5 17.06V19.5C22.5 20.05 22.05 20.5 21.5 20.5H21C20.45 20.5 20 20.05 20 19.5V18.5H19C18.45 18.5 18 18.05 18 17.5V16.1L15 13H1V3ZM3 5V11H13V5H3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5.5 18.5C6.32843 18.5 7 17.8284 7 17C7 16.1716 6.32843 15.5 5.5 15.5C4.67157 15.5 4 16.1716 4 17C4 17.8284 4.67157 18.5 5.5 18.5Z" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

export default function CartModal({ onClose }) {
  const { cartItems, updateQuantity, removeFromCart, totalPrice } = useCart();
  
  const [paymentMethod, setPaymentMethod] = useState('cod');
  
  // Стейти для форми
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [oblast, setOblast] = useState('');
  const [raion, setRaion] = useState('');
  const [warehouse, setWarehouse] = useState('');
  
  const [status, setStatus] = useState(''); 
  const [message, setMessage] = useState('');
  
  const [successOrderData, setSuccessOrderData] = useState(null); 

  // === ФУНКЦІЯ ОФОРМЛЕННЯ ЗАМОВЛЕННЯ ===
  const handleCheckout = async (e) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
        setMessage('Корзина порожня.');
        return;
    }

    // ВАЛІДАЦІЯ КОНТАКТНИХ ДАНИХ (завжди обов'язкова)
    if (!name || !phone) {
        setMessage("Будь ласка, вкажіть Ім'я та Номер телефону.");
        setStatus('error');
        return;
    }

    // ВАЛІДАЦІЯ АДРЕСИ (ТІЛЬКИ ДЛЯ НАЛОЖЕНОГО ПЛАТЕЖУ)
    if (paymentMethod === 'cod' && (!city || !warehouse)) {
        setMessage("Для Наложеного платежу необхідно вказати Місто та Відділення НП.");
        setStatus('error');
        return;
    }
    
    // 1. Збір даних
    const orderData = {
        customerName: name,
        customerPhone: phone,
        customerEmail: email,
        paymentMethod: paymentMethod,
        totalPrice: totalPrice,
        // Дані для Доставки (відправляються, навіть якщо порожні, для Monobank)
        npCity: city,
        npOblast: oblast,
        npRaion: raion,
        npWarehouse: warehouse,
        items: cartItems 
    };

    setStatus('loading');
    setMessage('Оформлення замовлення...');
    
    try {
        let API_URL = API_URL_CREATE_ORDER_COD;
        
        if (paymentMethod === 'mono') {
            API_URL = API_URL_CREATE_ORDER_MONO; 
        }
        
        // --- 2. Відправка на API ---
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });

        const result = await response.json();

        if (!response.ok || result.status === 'error' || result.message === 'Помилка Monobank API') {
             throw new Error(result.message || 'Невідома помилка сервера.');
        }

        // 3. Успіх (Наложений платіж)
        if (paymentMethod === 'cod') {
            setStatus('success');
            
            setSuccessOrderData({ 
                orderId: result.orderId, 
                totalPrice, 
                paymentMethod: 'cod' 
            });
            
            cartItems.forEach(item => removeFromCart(item.id));
            onClose(); 
            return;
        }

        // 4. Успіх Monobank (редирект)
        if (paymentMethod === 'mono' && result.invoiceUrl) {
            setMessage('Перенаправлення на сторінку оплати Monobank...');
            setStatus('success');
            
            // !!! КЛЮЧОВИЙ РЕДИРЕКТ !!!
            window.location.href = result.invoiceUrl;
            
            cartItems.forEach(item => removeFromCart(item.id)); 
            
            return;
        }

    } catch (e) {
        setStatus('error');
        setMessage(`Помилка оформлення: ${e.message}. Спробуйте Наложений платіж.`);
        console.error('Фінальна помилка Catch:', e);
    }
  };

  return (
    <>
        {/* === ОСНОВНЕ ВІКНО КОРЗИНИ === */}
        <div className={styles.modalOverlay} onClick={onClose}>
        <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={onClose}>
            <IconClose />
            </button>

            <h2 className={styles.title}>Ваша корзина</h2>

            <div className={styles.cartLayout}>
            
            {/* === ЛІВА КОЛОНКА: СПИСОК ТОВАРІВ === */}
            <div className={styles.itemsColumn}>
                {cartItems.length === 0 ? (
                <p>Ваша корзина порожня.</p>
                ) : (
                <div className={styles.itemsList}>
                    {cartItems.map(item => (
                    <div key={item.id} className={styles.cartItem}>
                        <img src={item.image} alt={item.name} className={styles.itemImage} />
                        <div className={styles.itemInfo}>
                        <h4 className={styles.itemName}>{item.name}</h4>
                        <p className={styles.itemOption}>{item.option.weight}</p>
                        <p className={styles.itemPrice}>{item.option.price} грн.</p>
                        </div>
                        <div className={styles.itemControls}>
                        <div className={styles.quantitySelector}>
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className={styles.removeButton}>
                            <IconTrash />
                        </button>
                        </div>
                    </div>
                    ))}
                </div>
                )}
            </div>

            {/* === ПРАВА КОЛОНКА: ОФОРМЛЕННЯ === */}
            <div className={styles.checkoutColumn}>
                <form onSubmit={handleCheckout}>
                
                <h3 className={styles.formTitle}>Оформлення замовлення</h3>
                
                <div className={styles.totalPrice}>
                    <span>Разом:</span>
                    <span>{totalPrice} грн.</span>
                </div>
                
                {/* --- Повідомлення про статус --- */}
                {message && (
                    <div className={`${styles.statusBox} ${status === 'error' ? styles.statusError : status === 'success' ? styles.statusSuccess : styles.statusLoading}`}>
                        {message}
                    </div>
                )}

                {/* --- Вибір оплати --- */}
                <div className={styles.paymentSelector}>
                    <label className={`${styles.paymentOption} ${paymentMethod === 'cod' ? styles.selected : ''}`}>
                    <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                    <IconCod />
                    <span>Наложений платіж</span>
                    </label>
                    <label className={`${styles.paymentOption} ${paymentMethod === 'mono' ? styles.selected : ''}`}>
                    <input type="radio" name="payment" value="mono" checked={paymentMethod === 'mono'} onChange={() => setPaymentMethod('mono')} />
                    <IconMono />
                    <span>Monobank</span>
                    </label>
                </div>
                
                {/* === КОНТАКТНІ ДАНІ (ЗАВЖДИ ВИДИМІ) === */}
                <div className={styles.codForm}>
                    <p className={styles.formSubtitle}>Контактні дані</p>
                    <input type="text" placeholder="Ім'я та Прізвище *" value={name} onChange={(e) => setName(e.target.value)} required />
                    <input type="tel" placeholder="Номер телефону *" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                    <input type="email" placeholder="Email (для квитанції)" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>


                {/* === ДОСТАВКА (ТЕПЕР ЗАВЖДИ ВИДИМА, АЛЕ УМОВНО ОБОВ'ЯЗКОВА) === */}
                <div className={styles.codForm}>
                    <p className={styles.formSubtitle}>Доставка (Нова Пошта)</p>
                    {/* Для Monobank ці поля не мають 'required', але для COD мають */}
                    <input type="text" placeholder="Ваше місто *" value={city} onChange={(e) => setCity(e.target.value)} required={paymentMethod === 'cod'} />
                    <input type="text" placeholder="Область (необов'язково)" value={oblast} onChange={(e) => setOblast(e.target.value)} />
                    <input type="text" placeholder="Район (необов'язково)" value={raion} onChange={(e) => setRaion(e.target.value)} />
                    <input type="text" placeholder="Номер відділення або Поштомат *" value={warehouse} onChange={(e) => setWarehouse(e.target.value)} required={paymentMethod === 'cod'} />
                </div>


                {/* --- Кнопка Оформити --- */}
                <button type="submit" className={styles.checkoutButton} disabled={cartItems.length === 0 || status === 'loading'}>
                    {status === 'loading' 
                        ? 'Обробка...' 
                        : paymentMethod === 'cod' 
                            ? 'Оформити замовлення' 
                            : 'Перейти до Monobank'}
                </button>

                </form>
            </div>
            </div>
            
        </div>
        </div>
        
        {/* === РЕНДЕРИМО МОДАЛЬНЕ ВІКНО УСПІХУ === */}
        {successOrderData && (
            <OrderSuccessModal 
                orderDetails={successOrderData} 
                onClose={() => setSuccessOrderData(null)} 
            />
        )}
    </>
  );
}