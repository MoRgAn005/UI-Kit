import { useTranslation } from 'react-i18next';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/shared/ui';
import { useCartStore } from '@/entities/cart';

export default function AddToCartButton({ product, onAdded }) {
  const { t } = useTranslation();
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <Button icon={ShoppingCart} onClick={() => {
      addToCart(product);
      onAdded?.();
    }}>{t('catalog.add')}</Button>
  );
}
