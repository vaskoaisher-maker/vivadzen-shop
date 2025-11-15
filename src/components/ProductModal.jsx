// src/components/ProductModal.jsx
import { useState } from 'react';
import styles from './ProductModal.module.css'; // <--- ВАЖЛИВИЙ РЯДОК
import { useCart } from '../context/CartContext.jsx'; 

// === Іконки ===
const IconClose = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IconCartPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M11 20C11 20.552 10.552 21 10 21C9.448 21 9 20.552 9 20C9 19.448 9.448 19 10 19C10.552 19 11 19.448 11 20ZM17 20C17 20.552 16.552 21 16 21C15.448 21 15 20.552 15 20C15 19.448 15.448 19 16 19C16.552 19 17 19.448 17 20ZM6.098 3L5.631 2H2V4H4.236L6.878 12.83L5.5 15.003C5.122 15.666 5.589 16.452 6.31 16.452H18V14.452H6.555C6.463 14.452 6.425 14.347 6.471 14.28L7.38 12.83H15.568C16.203 12.83 16.758 12.43 17.025 11.838L20.843 4.969C21.053 4.542 20.72 4 20.241 4H6.842L6.098 3ZM16 8V11H13V13H16V16H18V13H21V11H18V8H16Z" /></svg>
);
const IconChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 15.414L18.707 8.707C19.098 8.316 19.73 8.316 20.121 8.707C20.512 9.098 20.512 9.73 20.121 10.121L12.707 17.536C12.316 17.927 11.684 17.927 11.293 17.536L3.879 10.121C3.488 9.73 3.488 9.098 3.879 8.707C4.27 8.316 4.902 8.316 5.293 8.707L12 15.414Z" fill="currentColor"/>
  </svg>
);

// Вбудований компонент для опису, що згортається
function ExpandableDescription({ text }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  if (!text || text.length < 200) {
    return <p>{text || 'Опис відсутній.'}</p>;
  }

  return (
    <div className={styles.description}>
      <p className={`${styles.descriptionText} ${isExpanded ? styles.expanded : ''}`}>
        {text}
      </p>
      <button 
        className={styles.expandButton} 
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span>{isExpanded ? 'Згорнути' : 'Читати далі'}</span>
        <IconChevronDown />
      </button>
    </div>
  );
}


export default function ProductModal({ product, onClose }) {
  const [selectedOption, setSelectedOption] = useState(product.options[0]);
  const { addToCart } = useCart(); 

  const handleSelectChange = (e) => {
    const selectedWeight = e.target.value;
    const newOption = product.options.find(opt => opt.weight === selectedWeight);
    if (newOption) {
      setSelectedOption(newOption);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, selectedOption); 
    onClose(); 
  };

  if (!product) {
    return null; 
  }

  return (
    // === ЦЕЙ КЛАС .modalOverlay РОБИТЬ ЙОГО СПЛИВАЮЧИМ ===
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        
        <button className={styles.closeButton} onClick={onClose}>
          <IconClose />
        </button>

        <div className={styles.productGrid}>
          
          <div className={styles.imageColumn}>
            <img src={product.image || 'https://placehold.co/400x400/eeeeee/333333?text=VIVADZEN'} alt={product.name} />
          </div>

          <div className={styles.infoColumn}>
            <h2 className={styles.productName}>{product.name}</h2>
            
            <ExpandableDescription text={product.description} />
            
            <div className={styles.purchaseControls}>
              <div className={styles.productWeight}>
                <label htmlFor={`modal-weight-${product.id}`}>Вага:</label>
                <select 
                  id={`modal-weight-${product.id}`}
                  value={selectedOption.weight} 
                  onChange={handleSelectChange}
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
        </div>
        
      </div>
    </div>
  );
}