// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import './index.css'; // Наші глобальні стилі

// === ІМПОРТУЄМО ПРОВАЙДЕР КОРЗИНИ (створимо його наступним) ===
import { CartProvider } from './context/CartContext.jsx';

// === ІМПОРТУЄМО НАШІ СТОРІНКИ ===
import App from './App.jsx';
import HomePage from './pages/HomePage.jsx';
import AdminPage from './pages/AdminPage.jsx';

// === Створюємо маршрути ===
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // <== Це наш сайт (з хедером/футером)
    children: [
      {
        index: true, // Головна сторінка
        element: <HomePage />,
      },
    ],
  },
  {
    path: '/admin', // <--- НОВИЙ МАРШРУТ
    element: <AdminPage />, // <== Це адмінка (без хедера/футера)
  },
]);

// === ЗАПУСКАЄМО ДОДАТОК ===
// Ми "обгортаємо" все в <CartProvider>,
// щоб корзина була доступна на всіх сторінках
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </React.StrictMode>
);