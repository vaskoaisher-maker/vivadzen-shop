// src/pages/AdminProductsPage.jsx
import { useState, useEffect } from 'react';
import styles from './AdminProductsPage.module.css';
import ProductForm from '../components/ProductForm.jsx';
import Modal from '../components/Modal.jsx'; // Ми створимо цей компонент на кроці 9

// Іконки
const IconEdit = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 3L21 8L13 16L8 16L8 11L16 3ZM16 3L19 6ZM19 6L16 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 16H20C20.5304 16 21.0391 16.2107 21.4142 16.5858C21.7893 16.9609 22 17.4696 22 18V20C22 20.5304 21.7893 21.0391 21.4142 21.4142C21.0391 21.7893 20.5304 22 20 22H4C3.46957 22 2.96086 21.7893 2.58579 21.4142C2.21071 21.0391 2 20.5304 2 20V4C2 3.46957 2.21071 2.96086 2.58579 2.58579C2.96086 2.21071 3.46957 2 4 2H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const IconTrash = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 7H20M10 11V17M14 11V17M5 7L6 19C6 20.1046 6.89543 21 8 21H16C17.1046 21 18 20.1046 18 19L19 7M9 7V4C9 3.44772 9.44772 3 10 3H14C14.5523 3 15 3.44772 15 4V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const IconAdd = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>);


export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null); // Товар, який редагуємо

  const API_URL_PRODUCTS = 'https://food-court.store/vivaldi/products.php';
  const API_URL_DELETE = 'https://food-court.store/vivaldi/delete-product.php'; // Створимо пізніше

  // Завантаження товарів з API
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL_PRODUCTS);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      // Збираємо всі товари в один масив
      setProducts([
        ...data.teaProducts,
        ...data.coffeeProducts,
        ...data.superfoodProducts
      ]);
    } catch (e) {
      setError('Не вдалося завантажити товари: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Відкриття форми для додавання нового товару
  const handleAddNewProduct = () => {
    setProductToEdit(null); // Очищаємо, бо це новий товар
    setIsFormModalOpen(true);
  };

  // Відкриття форми для редагування існуючого товару
  const handleEditProduct = (product) => {
    setProductToEdit(product);
    setIsFormModalOpen(true);
  };

  // Видалення товару
  const handleDeleteProduct = async (productId, productName) => {
    if (!window.confirm(`Ви впевнені, що хочете видалити товар "${productName}"?`)) {
      return;
    }

    try {
      const response = await fetch(`${API_URL_DELETE}?id=${productId}`, {
        method: 'POST', // Використовуємо POST для видалення з міркувань безпеки, а не GET
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      alert(result.message);
      fetchProducts(); // Оновлюємо список товарів
    } catch (e) {
      alert('Помилка при видаленні товару: ' + e.message);
    }
  };

  // Закриття модального вікна форми, оновлення списку товарів
  const handleCloseFormModal = () => {
    setIsFormModalOpen(false);
    setProductToEdit(null);
    fetchProducts(); // Перезавантажуємо товари після змін
  };


  if (loading) return <p>Завантаження товарів...</p>;
  if (error) return <p className={styles.errorText}>{error}</p>;

  return (
    <div className={styles.productsPage}>
      <div className={styles.header}>
        <h2 className={styles.title}>Управління товарами</h2>
        <button className={styles.addButton} onClick={handleAddNewProduct}>
          <IconAdd /> <span>Додати товар</span>
        </button>
      </div>

      <div className={styles.productsList}>
        {products.length === 0 ? (
          <p>Наразі немає жодного товару. Додайте перший!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Фото</th>
                <th>Назва</th>
                <th>Категорія</th>
                <th>Опції</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>
                    {product.image && <img src={product.image} alt={product.name} className={styles.productImage} />}
                  </td>
                  <td>{product.name}</td>
                  <td>{product.categoryName}</td>
                  <td>
                    {product.options.map((opt, i) => (
                      <div key={i}>
                        {opt.weight}: {opt.price} грн. ({opt.inStock ? 'В наявності' : 'Немає'})
                      </div>
                    ))}
                  </td>
                  <td className={styles.actions}>
                    <button onClick={() => handleEditProduct(product)} className={styles.actionButton}>
                      <IconEdit />
                    </button>
                    <button onClick={() => handleDeleteProduct(product.id, product.name)} className={`${styles.actionButton} ${styles.deleteButton}`}>
                      <IconTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Модальне вікно для форми додавання/редагування */}
      {isFormModalOpen && (
        <Modal onClose={handleCloseFormModal}>
          <h3 className={styles.modalTitle}>{productToEdit ? 'Редагувати товар' : 'Додати новий товар'}</h3>
          <ProductForm productToEdit={productToEdit} onClose={handleCloseFormModal} />
        </Modal>
      )}
    </div>
  );
}