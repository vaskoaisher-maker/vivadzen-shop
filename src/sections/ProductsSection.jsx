// src/sections/ProductsSection.jsx
import { useRef } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import styles from './ProductsSection.module.css'; 

// === Іконки Стрілок ===
const IconArrow = ({ direction, className, onClick }) => (
  <button className={`${className} ${styles.arrowButton}`} onClick={onClick}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" 
         style={{ transform: direction === 'left' ? 'rotate(180deg)' : 'none' }}>
      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </button>
);


export default function ProductsSection({ id, title, products, bgColor = 'white', onProductSelect }) {
  
  const scrollRef = useRef(null); 
  
  const sectionStyle = {
    backgroundColor: bgColor,
  };
  
  // Функція прокрутки вліво
  const scrollLeft = () => {
    if (scrollRef.current) {
      // Прокручуємо на ширину одного елемента
      const cardWidth = scrollRef.current.children[0].offsetWidth; 
      scrollRef.current.scrollBy({
        left: -cardWidth,
        behavior: 'smooth'
      });
    }
  };

  // Функція прокрутки вправо
  const scrollRight = () => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.children[0].offsetWidth;
      scrollRef.current.scrollBy({
        left: cardWidth,
        behavior: 'smooth'
      });
    }
  };
  
  // === ВИПРАВЛЕННЯ: Показуємо стрілки, якщо товарів більше ОДНОГО ===
  const showArrows = products.length > 1;


  return (
    <section id={id} className={styles.productSection} style={sectionStyle}>
      <div className="container">
        <h2 className={styles.collectionTitle}>{title}</h2>
        
        <div className={styles.carouselWrapper}>
          
          {/* Стрілка ВЛІВО */}
          {showArrows && <IconArrow direction="left" className={styles.arrowLeft} onClick={scrollLeft} />}

          {/* === СІТКА ТОВАРІВ === */}
          <div className={styles.productGrid} ref={scrollRef}>
            {products.map(product => (
              // Кожен елемент має клас для каруселі
              <div key={product.id} className={styles.productGridItem}>
                <ProductCard 
                  product={product}
                  onDetailsClick={onProductSelect}
                />
              </div>
            ))}
          </div>

          {/* Стрілка ВПРАВО */}
          {showArrows && <IconArrow direction="right" className={styles.arrowRight} onClick={scrollRight} />}

        </div>
      </div>
    </section>
  );
}