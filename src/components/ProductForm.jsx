// src/components/ProductForm.jsx
import { useState } from 'react';
import styles from './ProductForm.module.css';

// Іконка смітника
const IconTrash = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 7H20M10 11V17M14 11V17M5 7L6 19C6 20.1046 6.89543 21 8 21H16C17.1046 21 18 20.1046 18 19L19 7M9 7V4C9 3.44772 9.44772 3 10 3H14C14.5523 3 15 3.44772 15 4V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function ProductForm({ productToEdit, onFormSubmitSuccess }) {
  
  const isEditMode = Boolean(productToEdit);
  
  const [name, setName] = useState(productToEdit?.name || '');
  const [description, setDescription] = useState(productToEdit?.description || '');
  const [category, setCategory] = useState(productToEdit?.categoryName || 'Чаї');
  
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(productToEdit?.image || ''); 
  
  // === ЗМІНА 1: Додаємо 'sku' в опції ===
  const [options, setOptions] = useState(productToEdit?.options || [
    { weight: '', price: '', inStock: true, sku: '' } // <-- ДОДАНО sku
  ]);
  
  const [status, setStatus] = useState('');
  const [message, setMessage] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file); 
      setImagePreview(URL.createObjectURL(file)); 
    }
  };

  const handleOptionChange = (index, field, value) => {
    const newOptions = [...options];
    if (field === 'inStock') {
      newOptions[index][field] = value === 'true'; 
    } else {
      newOptions[index][field] = value;
    }
    setOptions(newOptions);
  };

  const addOption = () => {
    // === ЗМІНА 2: Додаємо опцію з полем 'sku' ===
    setOptions([...options, { weight: '', price: '', inStock: true, sku: '' }]); // <-- ДОДАНО sku
  };

  const removeOption = (index) => {
    const newOptions = options.filter((_, i) => i !== index);
    setOptions(newOptions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('Завантаження...');

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('categoryName', category);
    
    if (imageFile) {
      formData.append('image', imageFile);
    }
    
    formData.append('options', JSON.stringify(options));
    
    let API_URL = '';
    
    if (isEditMode) {
      API_URL = 'https://food-court.store/vivaldi/update-product.php';
      formData.append('id', productToEdit.id);
    } else {
      API_URL = 'https://food-court.store/vivaldi/create-product.php';
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(result.message);
        
        if (!isEditMode) {
          setName('');
          setDescription('');
          setImageFile(null);
          setImagePreview('');
          // === ЗМІНА 3: Скидаємо форму з полем 'sku' ===
          setOptions([{ weight: '', price: '', inStock: true, sku: '' }]); // <-- ДОДАНО sku
        }
        
        if (onFormSubmitSuccess) {
          onFormSubmitSuccess();
        }

      } else {
        throw new Error(result.message || 'Невідома помилка');
      }
    } catch (error) {
      setStatus('error');
      setMessage(`Помилка: ${error.message}`);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      
      {message && (
        <div className={`${styles.statusMessage} ${status === 'success' ? styles.success : styles.error}`}>
          {message}
        </div>
      )}

      {/* Інші поля форми без змін */}
      <div className={styles.formGroup}>
        <label htmlFor="name">Назва товару</label>
        <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="description">Опис товару</label>
        <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows="5"></textarea>
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="image">Фото товару</label>
        <input type="file" id="image" accept="image/png, image/jpeg, image/webp" onChange={handleImageChange} />
        {imagePreview && (<div className={styles.imagePreview}><img src={imagePreview} alt="Прев'ю" /></div>)}
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="category">Категорія</label>
        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Чаї">Чаї</option>
          <option value="Кава">Кава</option>
          <option value="Суперфуди">Суперфуди</option>
        </select>
      </div>

      <h4 className={styles.optionsTitle}>Опції товару (грамовки)</h4>
      {options.map((option, index) => (
        <div key={index} className={styles.optionRow}>
          {/* === ЗМІНА 4: Додаємо поле для Артикула === */}
          <input 
            type="text" 
            placeholder="Артикул (SKU)" 
            value={option.sku || ''} // || '' для старих товарів без sku
            onChange={(e) => handleOptionChange(index, 'sku', e.target.value)}
            required 
          />
          <input 
            type="text" 
            placeholder="Вага (напр. '50 г')" 
            value={option.weight}
            onChange={(e) => handleOptionChange(index, 'weight', e.target.value)}
            required 
          />
          <input 
            type="number" 
            placeholder="Ціна (в грн)" 
            value={option.price}
            onChange={(e) => handleOptionChange(index, 'price', e.target.value)}
            required 
          />
          <select 
            value={String(option.inStock)} 
            onChange={(e) => handleOptionChange(index, 'inStock', e.target.value)}
          >
            <option value="true">В наявності</option>
            <option value="false">Немає</option>
          </select>
          
          {options.length > 1 && (
            <button type="button" className={styles.removeButton} onClick={() => removeOption(index)}>
              <IconTrash />
            </button>
          )}
        </div>
      ))}
      <button type="button" className={styles.addButton} onClick={addOption}>
        + Додати опцію
      </button>

      <button type="submit" className={styles.submitButton} disabled={status === 'loading'}>
        {status === 'loading' ? 'Збереження...' : (isEditMode ? 'Оновити товар' : 'Зберегти товар')}
      </button>
    </form>
  );
}