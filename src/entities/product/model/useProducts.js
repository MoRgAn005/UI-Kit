import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/productApi.js';
import fallbackProducts from './fallbackProducts.json';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [requestNumber, setRequestNumber] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 12000);

    setStatus('loading');

    async function loadProducts() {
      try {
        const data = await fetchProducts(controller.signal);
        if (!active) return;
        setProducts(data);
        setStatus('success');
      } catch {
        if (!active) return;
        setProducts(fallbackProducts);
        setStatus('fallback');
      } finally {
        clearTimeout(timeout);
      }
    }

    loadProducts();

    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [requestNumber]);

  return {
    products,
    status,
    retry: () => setRequestNumber((number) => number + 1),
  };
}
