import { useCallback, useState } from 'react';
import products from '../products.js';
import useCartStore from '../store/cartStore.js';
import ProductCard from '../components/ProductCard.jsx';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';
import Form from '../components/Form.jsx';
import Pagination from '../components/Pagination.jsx';
import Modal from '../components/Modal.jsx';

const PAGE_SIZE = 3;

export default function CatalogPage() {
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const addToCart = useCartStore((state) => state.addToCart);
  const closeModal = useCallback(() => setSelectedProduct(null), []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const visibleProducts = filteredProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleSearch() {
    setSearch(input.trim());
    setPage(1);
  }

  function resetSearch() {
    setInput('');
    setSearch('');
    setPage(1);
  }

  return (
    <>
      <h1>Каталог товаров</h1>
      <Form onSubmit={handleSearch}>
        <Input
          id="search"
          label="Поиск товара"
          type="search"
          value={input}
          placeholder="Введите название"
          onChange={(event) => setInput(event.target.value)}
        />
        <Button type="submit">Найти</Button>
        <Button variant="secondary" onClick={resetSearch}>Сбросить</Button>
      </Form>

      <p className="muted catalog-count">Найдено товаров: {filteredProducts.length}</p>
      <div className="product-grid">
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={addToCart}
            onDetails={setSelectedProduct}
          />
        ))}
      </div>
      {filteredProducts.length === 0 && <p className="empty">Товары не найдены.</p>}
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      {selectedProduct && (
        <Modal title={selectedProduct.name} onClose={closeModal}>
          <img className="modal-image" src={selectedProduct.image} alt={selectedProduct.name} />
          <p>{selectedProduct.description}</p>
          <p className="product-price">{selectedProduct.price.toLocaleString('ru-RU')} ₽</p>
          <div className="modal-actions">
            <Button onClick={() => {
              addToCart(selectedProduct);
              closeModal();
            }}>В корзину</Button>
          </div>
        </Modal>
      )}
    </>
  );
}
