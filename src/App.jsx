// src/App.jsx
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import './App.css'; 

// === ІМПОРТ МОДАЛЬНИХ ВІКОН ===
import ContactsModal from './components/ContactsModal.jsx';
import OfferModal from './components/OfferModal.jsx';
import CartModal from './components/CartModal.jsx';

// === ІМПОРТ ХУКА КОРЗИНИ ===
import { useCart } from './context/CartContext.jsx';

// === ВБУДОВАНІ ІКОНКИ (SVG) ===
const IconTruck = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M1 3C0.446 3 0 3.446 0 4V17C0 18.108 0.892 19 2 19H3V21H5V19H17V21H19V19H20C21.108 19 22 18.108 22 17V12.5C22 12.189 21.855 11.901 21.614 11.724L18.439 9.35C18.168 9.136 17.802 9.113 17.51 9.29L16 10.29V4C16 3.446 15.554 3 15 3H1ZM2 5H14V11.233L17.701 8.874C18.423 8.356 19.412 8.783 19.412 9.65V12.5H20V17H2V5ZM5 14C4.446 14 4 14.446 4 15C4 15.554 4.446 16 5 16C5.554 16 6 15.554 6 15C6 14.446 5.554 14 5 14ZM16 14C15.446 14 15 14.446 15 15C15 15.554 15.446 16 16 16C16.554 16 17 15.554 17 15C17 14.446 16.554 14 16 14Z" /></svg> );
const IconFileEarmarkText = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M7 1H13.5L19 6.5V23H5V1H7ZM13 2.5V7H17.5L13 2.5ZM7 8V10H17V8H7ZM7 12V14H17V12H7ZM7 16V18H13V16H7Z" /></svg> );
const IconTelephone = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z" fill="currentColor"/></svg> );
const IconCart3 = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M11 20C11 20.552 10.552 21 10 21C9.448 21 9 20.552 9 20C9 19.448 9.448 19 10 19C10.552 19 11 19.448 11 20ZM17 20C17 20.552 16.552 21 16 21C15.448 21 15 20.552 15 20C15 19.448 15.448 19 16 19C16.552 19 17 19.448 17 20ZM6.098 3L5.631 2H2V4H4.236L6.878 12.83L5.5 15.003C5.122 15.666 5.589 16.452 6.31 16.452H18V14.452H6.555C6.463 14.452 6.425 14.347 6.471 14.28L7.38 12.83H15.568C16.203 12.83 16.758 12.43 17.025 11.838L20.843 4.969C21.053 4.542 20.72 4 20.241 4H6.842L6.098 3Z" /></svg> );
const IconCaretDown = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 15.414L18.707 8.707C19.098 8.316 19.73 8.316 20.121 8.707C20.512 9.098 20.512 9.73 20.121 10.121L12.707 17.536C12.316 17.927 11.684 17.927 11.293 17.536L3.879 10.121C3.488 9.73 3.488 9.098 3.879 8.707C4.27 8.316 4.902 8.316 5.293 8.707L12 15.414Z" fill="currentColor"/>
  </svg>
);


export default function App() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  // === СТЕЙТИ ДЛЯ ВСІХ МОДАЛЬНИХ ВІКОН ===
  const [isContactsModalOpen, setIsContactsModalOpen] = useState(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  
  const { itemCount } = useCart(); // Отримуємо лічильник з контексту

  // Налаштування для плавного скролу
  const scrollProps = {
    spy: true, smooth: true, offset: -80, duration: 500
  };

  return (
    <div className="app-container">
      <header className="site-header">
        <div className="container header-nav">
          
          {/* Логотип скролить наверх */}
          <ScrollLink to="hero" {...scrollProps} className="logo">
            VIVADZEN
          </ScrollLink>

          <nav>
            {/* === Випадаюче меню "Товари" === */}
            <div 
              className="dropdown-container"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button className="nav-button">
                <span>Товари</span>
                <IconCaretDown />
              </button>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  <ScrollLink to="tea-section" {...scrollProps} onClick={() => setDropdownOpen(false)}>Чаї</ScrollLink>
                  <ScrollLink to="coffee-section" {...scrollProps} onClick={() => setDropdownOpen(false)}>Кава</ScrollLink>
                  <ScrollLink to="superfood-section" {...scrollProps} onClick={() => setDropdownOpen(false)}>Суперфуди</ScrollLink>
                </div>
              )}
            </div>
            
            {/* === Інші посилання (скроли та кнопки) === */}
            <ScrollLink to="delivery-section" {...scrollProps} className="nav-anchor">
              <IconTruck className="header-icon" /> <span>Оплата і Доставка</span>
            </ScrollLink>
            
            <button className="nav-anchor" onClick={() => setIsOfferModalOpen(true)}>
              <IconFileEarmarkText className="header-icon" /> <span>Публічна Оферта</span>
            </button>
            
            <button className="nav-anchor" onClick={() => setIsContactsModalOpen(true)}>
              <IconTelephone className="header-icon" /> <span>Контакти</span>
            </button>
          </nav>
          
          {/* === Кнопка Корзини === */}
          <button className="cart-button-round" onClick={() => setIsCartModalOpen(true)}> 
            <IconCart3 width="20" height="20" /> 
            {/* Лічильник */}
            {itemCount > 0 && (
              <span className="cart-item-count">{itemCount}</span>
            )}
          </button>
        </div>
      </header>

      <main>
        {/* Тут React Router вставить наш HomePage.jsx або AdminPage.jsx */}
        <Outlet /> 
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} VIVADZEN. Всі права захищено.</p>
        </div>
      </footer>

      {/* === РЕНДЕРИМО ВСІ МОДАЛЬНІ ВІКНА (якщо їх стейт 'true') === */}
      {isContactsModalOpen && <ContactsModal onClose={() => setIsContactsModalOpen(false)} />}
      {isOfferModalOpen && <OfferModal onClose={() => setIsOfferModalOpen(false)} />}
      {isCartModalOpen && <CartModal onClose={() => setIsCartModalOpen(false)} />}
    
    </div>
  );
}