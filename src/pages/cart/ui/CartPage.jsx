import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCartStore } from '@/entities/cart';
import { ProductImage, getProductName } from '@/entities/product';
import { Button } from '@/shared/ui';
import { formatPrice } from '@/shared/lib/formatPrice.js';

export default function CartPage() {
  const { t, i18n } = useTranslation();
  const { items, addToCart, decreaseQuantity, removeFromCart, clearCart } = useCartStore();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const price = (amount) => formatPrice(amount, i18n.language);

  return (
    <>
      <h1>{t('cart.title')}</h1>
      {items.length === 0 ? (
        <div className="empty">
          <p>{t('cart.empty')}</p>
          <Link to="/">{t('cart.go')}</Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {items.map((item) => {
              const name = getProductName(item, t);
              return (
                <article className="cart-item" key={item.id}>
                  <ProductImage product={item} />
                  <div className="cart-product">
                    <h2>{name}</h2>
                    <span>{t('cart.each', { price: price(item.price) })}</span>
                  </div>
                  <div className="quantity">
                    <Button icon={Minus} variant="secondary" aria-label={t('cart.decrease', { name })} onClick={() => decreaseQuantity(item.id)} />
                    <span>{item.quantity}</span>
                    <Button icon={Plus} variant="secondary" aria-label={t('cart.increase', { name })} onClick={() => addToCart(item)} />
                  </div>
                  <strong>{price(item.price * item.quantity)}</strong>
                  <Button icon={Trash2} variant="secondary" onClick={() => removeFromCart(item.id)}>{t('cart.remove')}</Button>
                </article>
              );
            })}
          </div>
          <div className="cart-summary">
            <strong>{t('cart.total', { total: price(total) })}</strong>
            <Button icon={Trash2} variant="secondary" onClick={clearCart}>{t('cart.clear')}</Button>
          </div>
        </>
      )}
    </>
  );
}
