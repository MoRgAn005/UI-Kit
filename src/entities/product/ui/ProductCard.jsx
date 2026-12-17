import { useTranslation } from 'react-i18next';
import { formatPrice } from '@/shared/lib/formatPrice.js';
import ProductImage from './ProductImage.jsx';
import { getProductName, getProductDescription } from '../model/productText.js';

export default function ProductCard({ product, children }) {
  const { t, i18n } = useTranslation();

  return (
    <article className="product-card">
      <ProductImage className="product-image" product={product} />
      <div className="product-info">
        <h2>{getProductName(product, t)}</h2>
        <p className="product-description">{getProductDescription(product, t)}</p>
        <span className="product-price">{formatPrice(product.price, i18n.language)}</span>
        <div className="card-actions">{children}</div>
      </div>
    </article>
  );
}
