// src/pages/HomePage.jsx
import { useState, useEffect } from 'react'; // <--- Дуже важливо!

// Імпортуємо всі наші секції-блоки
import HeroSection from '../sections/HeroSection.jsx';
import CategoriesSection from '../sections/CategoriesSection.jsx';
import ProductsSection from '../sections/ProductsSection.jsx';
import DeliverySection from '../sections/DeliverySection.jsx';
// import OfferSection from '../sections/OfferSection.jsx'; // Ми видалили це, бо це модальне вікно

// === ІМПОРТУЄМО МОДАЛЬНЕ ВІКНО ТОВАРУ ===
import ProductModal from '../components/ProductModal.jsx';

// === URL НАШОГО API ===
const API_URL = 'https://food-court.store/vivaldi/products.php';


export default function HomePage() {
  
  // === СТЕЙТИ ДЛЯ ТОВАРІВ З API ===
  const [teaProducts, setTeaProducts] = useState([]);
  const [coffeeProducts, setCoffeeProducts] = useState([]);
  const [superfoodProducts, setSuperfoodProducts] = useState([]);
  
  const [loading, setLoading] = useState(true); // Стан завантаження
  const [error, setError] = useState(null); // Стан помилки

  // === СТЕЙТ ДЛЯ МОДАЛЬНОГО ВІКНА (Найважливіше!) ===
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // === ЗАВАНТАЖЕННЯ ДАНИХ З API ===
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true); 
        setError(null);
        
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`Помилка HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        
        setTeaProducts(data.teaProducts || []);
        setCoffeeProducts(data.coffeeProducts || []);
        setSuperfoodProducts(data.superfoodProducts || []);
        
      } catch (e) {
        setError(e.message);
        console.error("Не вдалося завантажити товари:", e);
      } finally {
        setLoading(false); 
      }
    };

    fetchProducts();
  }, []); // [] = запустити 1 раз

  
  const teaSectionBg = 'var(--color-green-muted)';
  
  // === ФУНКЦІЯ, ЯКА ВІДКРИВАЄ ВІКНО ===
  const handleProductSelect = (product) => {
    setSelectedProduct(product);
  };

  // === УМОВНИЙ РЕНДЕРИНГ ===
  if (loading) {
    return (
      <div style={{ padding: '5rem', textAlign: 'center', fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>
        Завантаження товарів...
      </div>
    );
  }

  if (error) {
     return (
      <div style={{ padding: '5rem', textAlign: 'center', fontSize: '1.5rem', color: 'red' }}>
        Помилка: {error}. Не вдалося завантажити товари. Перезавантажте сторінку.
      </div>
    );
  }

  // === ГОЛОВНА СТОРІНКА (ЯКЩО ВСЕ ОК) ===
  return (
    <>
      <HeroSection />
      <CategoriesSection />

      {/* === Блок 3: Чаї === */}
      {teaProducts.length > 0 && (
        <ProductsSection 
          id="tea-section"
          title='Колекція чаїв "Вівадзен"'
          products={teaProducts} 
          bgColor={teaSectionBg}
          onProductSelect={handleProductSelect} // <--- ПЕРЕДАЄМО ФУНКЦІЮ
        />
      )}

      {/* === Блок 4: Кава === */}
      {coffeeProducts.length > 0 && (
        <ProductsSection 
          id="coffee-section"
          title='Колекція кави "Вівадзен"'
          products={coffeeProducts} 
          bgColor="var(--color-light)"
          onProductSelect={handleProductSelect} // <--- ПЕРЕДАЄМО ФУНКЦІЮ
        />
      )}

      {/* === Блок 5: Суперфуди === */}
      {superfoodProducts.length > 0 && (
        <ProductsSection 
          id="superfood-section"
          title="Колекція суперфудів"
          products={superfoodProducts}
          bgColor={teaSectionBg}
          onProductSelect={handleProductSelect} // <--- ПЕРЕДАЄМО ФУНКЦІЮ
        />
      )}

      {/* === Блок 6: Доставка === */}
      <DeliverySection />
      
      {/* === Модальне вікно товару === */}
      {/* Воно рендериться ТУТ, коли 'selectedProduct' - це не 'null' */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </>
  );
}