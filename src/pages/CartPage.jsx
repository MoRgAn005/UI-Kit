import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import useCartStore from '../store/cartStore.js';

export default function CartPage() {
  const { items, addToCart, decreaseQuantity, removeFromCart, clearCart } = useCartStore();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <h1>Корзина</h1>
      {items.length === 0 ? (
        <div className="empty">
          <p>Корзина пока пуста.</p>
          <Link to="/">Перейти в каталог</Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-product">
                  <h2>{item.name}</h2>
                  <span>{item.price.toLocaleString('ru-RU')} ₽ за шт.</span>
                </div>
                <div className="quantity">
                  <Button variant="secondary" aria-label={'Уменьшить — ' + item.name} onClick={() => decreaseQuantity(item.id)}>−</Button>
                  <span>{item.quantity}</span>
                  <Button variant="secondary" aria-label={'Увеличить — ' + item.name} onClick={() => addToCart(item)}>+</Button>
                </div>
                <strong>{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</strong>
                <Button variant="secondary" onClick={() => removeFromCart(item.id)}>Удалить</Button>
              </article>
            ))}
          </div>
          <div className="cart-summary">
            <strong>Итого: {total.toLocaleString('ru-RU')} ₽</strong>
            <Button variant="secondary" onClick={clearCart}>Очистить корзину</Button>
          </div>
        </>
      )}
    </>
  );
}
