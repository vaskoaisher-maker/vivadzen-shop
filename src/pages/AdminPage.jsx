// src/pages/AdminPage.jsx
import { useState } from 'react';
import styles from './AdminPage.module.css'; 
import ProductForm from '../components/ProductForm.jsx';
import ProductList from '../components/ProductList.jsx'; // Список товарів
import OrderList from '../components/OrderList.jsx'; // <--- СПИСОК ЗАМОВЛЕНЬ

const ADMIN_PASSWORD = "vivaldi_admin"; // Ваш пароль

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState('');

  // === ЗМІНА: Встановлюємо 'orders' як вкладку за замовчуванням ===
  const [activeTab, setActiveTab] = useState('orders'); 

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Неправильний пароль!');
    }
  };

  // === Якщо ще не ввійшли в систему (Форма входу) ===
  if (!isLoggedIn) {
    return (
      <div className={styles.loginContainer}>
        <form onSubmit={handleLogin} className={styles.loginForm}>
          <h2>Вхід в Адмін-Панель</h2>
          <p>Введіть пароль для доступу</p>
          <input
            type="password"
            placeholder="Ваш пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className={styles.errorMsg}>{error}</p>}
          <button type="submit">Увійти</button>
        </form>
      </div>
    );
  }

  // === Якщо ввійшли успішно (Сама Адмінка) ===
  return (
    <div className={styles.adminDashboard}>
      <div className="container">
        
        <h2 className={styles.title}>Адмін-Панель VIVADZEN</h2>

        {/* === НАВІГАЦІЯ (ВКЛАДКИ) === */}
        <div className={styles.tabs}>
          <button 
            className={`${styles.tabButton} ${activeTab === 'orders' ? styles.active : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Замовлення
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === 'view' ? styles.active : ''}`}
            onClick={() => setActiveTab('view')}
          >
            Мої товари
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === 'add' ? styles.active : ''}`}
            onClick={() => setActiveTab('add')}
          >
            Додати товар
          </button>
        </div>
        
        {/* === ВІДОБРАЖЕННЯ ВМІСТУ ВКЛАДОК === */}

        {/* --- Вкладка "Замовлення" --- */}
        {activeTab === 'orders' && (
          <div className={styles.widget}>
            <h3 className={styles.widgetTitle}>Список замовлень</h3>
            <OrderList /> 
          </div>
        )}

        {/* --- Вкладка "Мої товари" --- */}
        {activeTab === 'view' && (
          <div className={styles.widget}>
            <h3 className={styles.widgetTitle}>Редагування товарів</h3>
            <ProductList /> 
          </div>
        )}

        {/* --- Вкладка "Додати товар" --- */}
        {activeTab === 'add' && (
          <div className={styles.widget}>
            <h3 className={styles.widgetTitle}>Додати новий товар</h3>
            <ProductForm /> 
          </div>
        )}

      </div>
    </div>
  );
}