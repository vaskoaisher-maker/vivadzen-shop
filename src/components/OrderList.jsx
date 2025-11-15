// src/components/OrderList.jsx
import { useState, useEffect } from 'react';
import styles from './OrderList.module.css'; 

// URL нашого API для замовлень
const API_URL_ORDERS = 'https://food-court.store/vivaldi/orders.php';
// URL для оновлення статусу
const API_URL_UPDATE_STATUS = 'https://food-court.store/vivaldi/update-order-status.php';

// Карта статусів для відображення
const STATUS_MAP = {
  all: { label: 'Всі', class: '' },
  new: { label: 'Нове', class: styles.statusNew },
  processing: { label: 'В обробці', class: styles.statusProcessing },
  shipped: { label: 'Відправлено', class: styles.statusShipped },
  done: { label: 'Виконано', class: styles.statusDone },
  paid: { label: 'ОПЛАЧЕНО', class: styles.statusPaid }
};

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeOrder, setActiveOrder] = useState(null); 
  const [statusMessage, setStatusMessage] = useState(''); 
  const [filterStatus, setFilterStatus] = useState('all'); 

  // === Функція завантаження замовлень (без змін) ===
  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL_ORDERS);
      if (!response.ok) {
        throw new Error('Не вдалося завантажити замовлення');
      }
      const data = await response.json();
      setOrders(data.orders || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // === Обробник зміни статусу (без змін) ===
  const handleStatusChange = async (orderId, newStatus) => {
    setStatusMessage('Оновлення статусу...');
    try {
      const response = await fetch(API_URL_UPDATE_STATUS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: orderId, status: newStatus }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Помилка сервера');
      }

      fetchOrders(); 
      setStatusMessage(`Статус замовлення #${orderId} оновлено.`);
      setTimeout(() => setStatusMessage(''), 3000);

    } catch (e) {
      setStatusMessage(`Помилка оновлення: ${e.message}`);
      setTimeout(() => setStatusMessage(''), 3000);
      console.error(e);
    }
  };
  
  // === ОНОВЛЕНО: Рендеринг позицій замовлення (для деталей) ===
  const renderOrderDetails = (order) => (
    <div className={styles.orderDetails}>
      <button onClick={() => setActiveOrder(null)} className={styles.backButton}>
        ← Назад до списку
      </button>
      <h2 className={styles.detailTitle}>Замовлення №{order.id} ({STATUS_MAP[order.status]?.label})</h2>

      <h4>Дані клієнта</h4>
      <div className={styles.deliveryInfo}>
          {/* === ВИПРАВЛЕННЯ: Показ даних клієнта === */}
          <p><strong>Ім'я та прізвище:</strong> {order.customerName || 'Не вказано'}</p>
          <p><strong>Телефон:</strong> <a href={`tel:${order.customerPhone}`} target="_blank" rel="noopener noreferrer">{order.customerPhone || '—'}</a></p>
          <p><strong>Email:</strong> <a href={`mailto:${order.customerEmail}`} target="_blank" rel="noopener noreferrer">{order.customerEmail || '—'}</a></p>
      </div>

      <h4>Деталі оплати та доставки</h4>
      <div className={styles.deliveryInfo}>
          <p><strong>Оплата:</strong> 
            <span style={{ fontWeight: 'bold', color: order.paymentMethod === 'cod' ? '#DC143C' : '#2E8B57' }}>
                {order.paymentMethod === 'cod' ? 'Наложений платіж' : 'Monobank (онлайн)'}
            </span>
          </p>
          
          {/* === ВИПРАВЛЕННЯ: Дані доставки для обох методів === */}
          {(order.npCity || order.npWarehouse) && (
              <div style={{ marginTop: '10px' }}>
                  <p><strong>Місто:</strong> {order.npCity || '—'}</p>
                  {order.npOblast && <p><strong>Область:</strong> {order.npOblast}</p>}
                  {order.npRaion && <p><strong>Район:</strong> {order.npRaion}</p>}
                  <p><strong>Відділення НП:</strong> {order.npWarehouse || '—'}</p>
              </div>
          )}
          {(!order.npCity && !order.npWarehouse && order.paymentMethod === 'cod') && (
            <p style={{color: '#DC143C', fontWeight: 'bold', marginTop: '10px'}}>
                Увага: Дані доставки не вказані. Зв'яжіться з клієнтом!
            </p>
          )}

      </div>

      <h4>Позиції замовлення ({order.items.length} товарів)</h4>
      <ul className={styles.itemsList}>
        {order.items.map(item => (
          <li key={item.id}>
            {item.productName} ({item.productWeight}) x {item.quantity} шт. = <strong>{item.productPrice * item.quantity} грн.</strong>
          </li>
        ))}
      </ul>
      
      <div className={styles.totalBlock}>
        Загальна сума: <strong>{order.totalPrice} грн.</strong>
      </div>
    </div>
  );
  
  // === УМОВНИЙ РЕНДЕРИНГ ===
  const filteredOrders = orders.filter(order => 
    filterStatus === 'all' || order.status === filterStatus
  );

  if (loading) {
    return <div className={styles.statusMessage}>Завантаження замовлень...</div>;
  }
  
  if (error) {
    return <div className={`${styles.statusMessage} ${styles.error}`}>Помилка: {error}</div>;
  }
  
  if (activeOrder) {
    return renderOrderDetails(activeOrder);
  }

  return (
    <div className={styles.listContainer}>
      {statusMessage && (
        <div className={styles.messageBox}>{statusMessage}</div>
      )}
      
      {/* === ПАНЕЛЬ ФІЛЬТРІВ === */}
      <div className={styles.filterBar}>
        {Object.keys(STATUS_MAP).map(key => (
          <button
            key={key}
            className={`${styles.filterButton} ${key === filterStatus ? styles.activeFilter : ''}`}
            onClick={() => setFilterStatus(key)}
          >
            {STATUS_MAP[key].label} ({key === 'all' ? orders.length : orders.filter(o => o.status === key).length})
          </button>
        ))}
      </div>
      
      {filteredOrders.length === 0 && (
        <div className={styles.statusMessage}>
            Немає замовлень зі статусом: "{STATUS_MAP[filterStatus]?.label}"
        </div>
      )}

      {filteredOrders.length > 0 && (
        <table className={styles.ordersTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Дата</th>
              <th>Клієнт</th>
              <th>Сума</th>
              <th>Статус</th>
              <th>Дії</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              // Додаємо клас, що відповідає поточному статусу
              <tr key={order.id} className={STATUS_MAP[order.status]?.class}>
                
                <td>{order.id}</td>
                
                <td>{order.created_at_formatted}</td>
                
                {/* Клієнт */}
                <td>
                  <strong>{order.customerName}</strong>
                  <br/>
                  <small>{order.customerPhone}</small>
                </td>
                
                <td><strong>{order.totalPrice} грн.</strong></td>
                
                {/* Статус */}
                <td>
                  <select 
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className={styles.statusSelect}
                  >
                    {['new', 'processing', 'shipped', 'done', 'paid'].map(statusKey => (
                         <option key={statusKey} value={statusKey}>{STATUS_MAP[statusKey].label}</option>
                    ))}
                  </select>
                </td>
                
                {/* Дії */}
                <td>
                  <button 
                    onClick={() => setActiveOrder(order)}
                    className={styles.detailsButton}
                  >
                    Деталі
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}