import { getProductName } from '../model/productText.js';
import { useTranslation } from 'react-i18next';

export default function ProductImage({ product, className }) {
  const { t } = useTranslation();
  // Для известных товаров есть локальные фотографии, чтобы они открывались и без CDN.
  const hasLocalImage = product.id >= 99 && product.id <= 112;
  const src = hasLocalImage ? import.meta.env.BASE_URL + 'images/' + product.id + '.webp' : product.thumbnail;

  return <img className={className} src={src} alt={getProductName(product, t)} loading="lazy" />;
}
