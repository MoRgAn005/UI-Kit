import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Plus, Info } from 'lucide-react';
import { Button, Input, Form, Modal, Pagination } from '@/shared/ui';
import { ProductCard } from '@/entities/product';
import { useSelectionStore } from '@/entities/selection';

const API_URL = 'https://dummyjson.com/products/category/mobile-accessories?limit=6&select=id,title,description,price,thumbnail';
const PAGE_SIZE = 3;

export default function CatalogPage() {
  const { t, i18n } = useTranslation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const items = useSelectionStore((state) => state.items);
  const add = useSelectionStore((state) => state.add);
  const clear = useSelectionStore((state) => state.clear);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);

    // GET-запрос выполняется при открытии страницы и при повторной попытке.
    fetch(API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data.products)) throw new Error('Invalid response');
        if (!controller.signal.aborted) setProducts(data.products);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reload]);

  const filtered = products.filter((product) => product.title.toLowerCase().includes(search.toLowerCase()));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  function formatPrice(price) {
    return new Intl.NumberFormat(i18n.language, { style: 'currency', currency: 'USD' }).format(price);
  }

  return (
    <>
      <h1>{t('products')}</h1>
      <Form onSubmit={() => { setSearch(input.trim()); setPage(1); }}>
        <Input id="product-search" label={t('search')} icon={Search} value={input} onChange={(event) => setInput(event.target.value)} />
        <Button type="submit" icon={Search}>{t('find')}</Button>
        <Button variant="secondary" onClick={() => { setInput(''); setSearch(''); setPage(1); }}>{t('reset')}</Button>
      </Form>

      <div className="selection-bar">
        <span>{t('selected', { count: items.length })}</span>
        <Button variant="secondary" disabled={!items.length} onClick={clear}>{t('clear')}</Button>
      </div>

      {loading && <p role="status">{t('loading')}</p>}
      {error && (
        <div className="ui-notice">
          <p role="alert">{t('productsError')}</p>
          <Button onClick={() => setReload(reload + 1)}>{t('retry')}</Button>
        </div>
      )}
      {!loading && !error && (
        <>
          <div className="product-grid">
            {visible.map((product) => (
              <ProductCard key={product.id} title={product.title} image={product.thumbnail} price={formatPrice(product.price)}>
                <Button variant="secondary" icon={Info} onClick={() => setSelectedProduct(product)}>{t('details')}</Button>
                <Button icon={Plus} onClick={() => add(product)}>{t('add')}</Button>
              </ProductCard>
            ))}
          </div>
          {filtered.length === 0 && <p>{t('empty')}</p>}
          <Pagination page={page} totalPages={totalPages} onChange={setPage}
            previousLabel={t('previous')} nextLabel={t('next')} />
        </>
      )}

      {selectedProduct && (
        <Modal title={selectedProduct.title} closeLabel={t('close')} onClose={() => setSelectedProduct(null)}>
          <img className="details-image" src={selectedProduct.thumbnail} alt={selectedProduct.title} />
          <p>{selectedProduct.description}</p>
          <p><strong>{formatPrice(selectedProduct.price)}</strong></p>
        </Modal>
      )}
    </>
  );
}
