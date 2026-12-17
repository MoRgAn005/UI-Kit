import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Info, RefreshCw } from 'lucide-react';
import { ProductCard, ProductImage, getProductName, getProductDescription, useProducts } from '@/entities/product';
import { ProductSearch } from '@/features/product-search';
import { AddToCartButton } from '@/features/add-to-cart';
import { Button, Modal, Pagination } from '@/shared/ui';
import { formatPrice } from '@/shared/lib/formatPrice.js';

const PAGE_SIZE = 3;

export default function CatalogPage() {
  const { t, i18n } = useTranslation();
  const { products, status, retry } = useProducts();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const closeModal = useCallback(() => setSelectedProduct(null), []);

  const filteredProducts = products.filter((product) => {
    const name = product.title + ' ' + getProductName(product, i18n.getFixedT('ru'));
    return name.toLowerCase().includes(search.toLowerCase());
  });
  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const activePage = Math.min(page, Math.max(totalPages, 1));
  const visibleProducts = filteredProducts.slice((activePage - 1) * PAGE_SIZE, activePage * PAGE_SIZE);

  function handleSearch(value) {
    setSearch(value);
    setPage(1);
  }

  return (
    <>
      <h1>{t('catalog.title')}</h1>
      <ProductSearch onSearch={handleSearch} />

      <div className="catalog-status" aria-live="polite">
        {status === 'loading' && <p className="muted">{t('catalog.loading')}</p>}
        {status === 'success' && <p className="muted">{t('catalog.api')}</p>}
        {status === 'fallback' && (
          <div className="notice">
            <Info size={18} aria-hidden="true" />
            <span>{t('catalog.fallback')}</span>
            <Button icon={RefreshCw} variant="secondary" onClick={retry}>{t('catalog.retry')}</Button>
          </div>
        )}
      </div>

      {status !== 'loading' && (
        <>
          <p className="muted catalog-count">{t('catalog.count', { count: filteredProducts.length })}</p>
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product}>
                <Button icon={Info} variant="secondary" onClick={() => setSelectedProduct(product)}>{t('catalog.details')}</Button>
                <AddToCartButton product={product} />
              </ProductCard>
            ))}
          </div>
          {filteredProducts.length === 0 && <p className="empty">{t('catalog.empty')}</p>}
          <Pagination page={activePage} totalPages={totalPages} onChange={setPage} />
        </>
      )}

      {selectedProduct && (
        <Modal title={getProductName(selectedProduct, t)} onClose={closeModal}>
          <ProductImage className="modal-image" product={selectedProduct} />
          <p>{getProductDescription(selectedProduct, t)}</p>
          <p className="product-price">{formatPrice(selectedProduct.price, i18n.language)}</p>
          <div className="modal-actions"><AddToCartButton product={selectedProduct} onAdded={closeModal} /></div>
        </Modal>
      )}
    </>
  );
}
