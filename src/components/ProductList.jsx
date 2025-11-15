// src/components/ProductList.jsx
import { useState, useEffect } from 'react';
import styles from './ProductList.module.css'; 
import EditProductModal from './EditProductModal.jsx';

// URLи і Іконки без змін...
const API_URL_GET = 'https://food-court.store/vivaldi/products.php';
const API_URL_DELETE = 'https://food-court.store/vivaldi/delete-product.php';
const IconEdit = () => ( <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M18.5 2.5C18.8978 2.10218 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10218 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const IconTrash = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 7H20M10 11V17M14 11V17M5 7L6 19C6 20.1046 6.89543 21 8 21H16C17.1046 21 18 20.1046 18 19L19 7M9 7V4C9 3.44772 9.44772 3 10 3H14C14.5523 3 15 3.44772 15 4V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>);

export default function ProductList() {
  // Вся логіка (хуки, функції fetch, delete, edit) залишається без змін...
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteStatus, setDeleteStatus] = useState(''); 
  const [editingProduct, setEditingProduct] = useState(null); 

  const fetchProducts = async () => { setLoading(true); setError(null); try { const response = await fetch(API_URL_GET); if (!response.ok) { throw new Error('Не вдалося завантажити дані'); } const data = await response.json(); const allProducts = [ ...data.teaProducts, ...data.coffeeProducts, ...data.superfoodProducts ]; setProducts(allProducts); } catch (e) { setError(e.message); } finally { setLoading(false); } };
  useEffect(() => { fetchProducts(); }, []);
  const handleEdit = (product) => { setEditingProduct(product); };
  const handleCloseEditModal = () => { setEditingProduct(null); };
  const handleProductUpdated = () => { handleCloseEditModal(); fetchProducts(); setDeleteStatus('Товар успішно оновлено!'); setTimeout(() => setDeleteStatus(''), 3000); };
  const handleDelete = async (id, name) => { if (!confirm(`Ви впевнені, що хочете видалити товар "${name}"? Цю дію неможливо скасувати.`)) { return; } setDeleteStatus('Видалення...'); try { const response = await fetch(API_URL_DELETE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: id }) }); let result; try { result = await response.json(); } catch (e) { throw new Error(`Помилка сервера. HTTP Status: ${response.status}.`); } if (!response.ok) { throw new Error(result.message || `Помилка сервера.`); } setDeleteStatus(result.message); fetchProducts(); } catch (e) { setDeleteStatus(`Помилка: ${e.message}`); console.error('Помилка видалення:', e); } };
  
  if (loading) { return <div className={styles.statusMessage}>Завантаження товарів...</div>; }
  if (error) { return <div className={`${styles.statusMessage} ${styles.error}`}>Помилка завантаження списку: {error}</div>; }

  return (
    <div className={styles.listContainer}>
      
      {deleteStatus && (
        <div className={styles.statusMessage} style={{ backgroundColor: '#e6f4ea', color: 'var(--color-green-dark)' }}>
          {deleteStatus}
        </div>
      )}

      {products.length === 0 && (
        <div className={styles.statusMessage}>Товарів ще не додано.</div>
      )}

      {products.length > 0 && (
        <table className={styles.productTable}>
          <thead>
            <tr>
              <th>Фото</th>
              <th>Назва</th>
              <th>Категорія</th>
              <th>Опції</th>
              <th>Дії</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>
                  <img src={product.image || 'https://placehold.co/100x100/eeeeee/333333?text=N/A'} alt={product.name} className={styles.productImage}/>
                </td>
                <td>
                  <span className={styles.productName}>{product.name}</span>
                </td>
                <td>
                  <span className={styles.productCategory}>{product.categoryName}</span>
                </td>
                <td>
                  <ul className={styles.optionsList}>
                    {/* === ОСЬ ТУТ ВНОСИМО ЗМІНИ === */}
                    {product.options.map(opt => (
                      <li key={opt.weight}>
                        {/* Показуємо артикул, якщо він є */}
                        {opt.sku && <span className={styles.productSku}>Арт: {opt.sku}</span>}
                        {opt.weight} - <strong>{opt.price} грн.</strong> 
                        <span className={opt.inStock ? styles.inStock : styles.outOfStock}>
                          ({opt.inStock ? 'В наявності' : 'Немає'})
                        </span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td>
                  <div className={styles.actionButtons}>
                    <button className={styles.editButton} onClick={() => handleEdit(product)}>
                      <IconEdit />
                      <span>Редагувати</span>
                    </button>
                    <button className={styles.deleteButton} onClick={() => handleDelete(product.id, product.name)}>
                      <IconTrash />
                      <span>Видалити</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editingProduct && (
        <EditProductModal 
          productToEdit={editingProduct} 
          onClose={handleCloseEditModal}
          onProductUpdated={handleProductUpdated} 
        />
      )}
    </div>
  );
}