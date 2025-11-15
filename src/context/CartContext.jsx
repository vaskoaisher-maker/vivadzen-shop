// src/context/CartContext.jsx
import React, { createContext, useContext, useState } from 'react';

// 1. Створюємо контекст
const CartContext = createContext();

// 2. Створюємо "хук", щоб легко отримувати дані в компонентах
// (Ми будемо писати `useCart()` замість довгої `useContext(CartContext)`)
export function useCart() {
  return useContext(CartContext);
}

// 3. Створюємо "Провайдер" (обгортку для всього додатку)
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Функція додавання в корзину
  const addToCart = (product, option) => {
    // Створюємо унікальний ID для товару з опцією (напр. 't1-50 г')
    const itemId = `${product.id}-${option.weight}`;

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === itemId);

      if (existingItem) {
        // Якщо товар + опція вже є - збільшуємо кількість
        return prevItems.map(item =>
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Якщо ні - додаємо новий товар в корзину
        return [
          ...prevItems,
          {
            id: itemId,
            productId: product.id,
            name: product.name,
            image: product.image,
            option: option,
            quantity: 1,
          }
        ];
      }
    });
    // console.log('Додано в корзину:', product.name, option.weight);
  };

  // Функція оновлення кількості
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      // Якщо 0 - видаляємо
      removeFromCart(itemId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  // Функція видалення з корзини
  const removeFromCart = (itemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  // Рахуємо загальну суму і кількість
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.option.price * item.quantity, 0);

  // Передаємо всі наші функції та дані в додаток
  const value = {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    itemCount,
    totalPrice
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}