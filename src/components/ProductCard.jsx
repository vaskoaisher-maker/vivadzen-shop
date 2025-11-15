// src/components/ProductCard.jsx
import { useState } from 'react';
import styles from './ProductCard.module.css';
import { useCart } from '../context/CartContext.jsx';

// Іконка для кнопки "В корзину"
const IconCartPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 20C11 20.552 10.552 21 10 21C9.448 21 9 20.552 9 20C9 19.448 9.448 19 10 19C10.552 19 11 19.448 11 20ZM17 20C17 20.552 16.552 21 16 21C15.448 21 15 20.552 15 20C15 19.448 15.448 19 16 19C16.552 19 17 19.448 17 20ZM6.098 3L5.631 2H2V4H4.236L6.878 12.83L5.5 15.003C5.122 15.666 5.589 16.452 6.31 16.452H18V14.452H6.555C6.463 14.452 6.425 14.347 6.471 14.28L7.38 12.83H15.568C16.203 12.83 16.758 12.43 17.025 11.838L20.843 4.969C21.053 4.542 20.72 4 20.241 4H6.842L6.098 3ZM16 8V11H13V13H16V16H18V13H21V11H18V8H16Z" />
  </svg>
);

// product - це дані, onDetailsClick - це ФУНКЦІЯ, яку ми отримали
export default function ProductCard({ product, onDetailsClick }) {
  const [selectedOption, setSelectedOption] = useState(product.options[0]);
  const { addToCart } = useCart(); 

  const handleSelectChange = (e) => {
    e.stopPropagation(); 
    const selectedWeight = e.target.value;
    const newOption = product.options.find(opt => opt.weight === selectedWeight);
    if (newOption) {
      setSelectedOption(newOption);
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); 
    addToCart(product, selectedOption); 
  };

  // === ВАЖЛИВИЙ ОБРОБНИК (ДЕТАЛЬНІШЕ) ===
  const handleDetails = (e) => {
    // ===!!! ОЦЕ НАШ ТЕСТ !!!===
    console.log('!!! 1. КЛІК НА КАРТЦІ !!!', product.name);
    // ============================
    
    e.stopPropagation(); 
    
    // Перевіряємо, чи onDetailsClick взагалі існує
    if (onDetailsClick) {
      onDetailsClick(product); // Викликаємо функцію, передану згори
    } else {
      console.error('!!! ПОМИЛКА: onDetailsClick не передано в ProductCard !!!');
    }
  };

  return (
    <div className={styles.productCard} onClick={handleDetails}>
      <div className={styles.productImageWrapper}>
        <img src={product.image || 'https://placehold.co/400x400/eeeeee/333333?text=VIVADZEN'} alt={product.name} />
      </div>
      <h3 className={styles.productName}>{product.name}</h3>
      
      <button onClick={handleDetails} className={styles.productDetailsLink}>
        Детальніше
      </button>

      <div className={styles.productPurchaseRow}>
        <div className={styles.productWeight}>
          <label htmlFor={`weight-${product.id}`} onClick={(e) => e.stopPropagation()}>Вага</label>
          <select 
            id={`weight-${product.id}`}
            value={selectedOption.weight} 
            onChange={handleSelectChange}
            onClick={(e) => e.stopPropagation()} 
            className={styles.weightSelect}
          >
            {product.options.map((opt) => (
              <option key={opt.weight} value={opt.weight}>
                {opt.weight}
              </option>
            ))}
          </select>
        </div>
        
        <span className={`${styles.productStock} ${selectedOption.inStock ? styles.inStock : styles.outOfStock}`}>
          {selectedOption.inStock ? 'В наявності' : 'Немає'}
        </span>
      </div>

      <div className={styles.productActionRow}>
        <span className={styles.productPrice}>{selectedOption.price} грн.</span>
        <button 
          className={styles.productAddButton} 
          disabled={!selectedOption.inStock}
          onClick={handleAddToCart}
        >
          <IconCartPlus />
          <span>В корзину</span>
        </button>
      </div>
    </div>
  );
}