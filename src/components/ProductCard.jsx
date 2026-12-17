import Button from './Button.jsx';

export default function ProductCard({ product, onAdd, onDetails }) {
  return (
    <article className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <div className="product-info">
        <h2>{product.name}</h2>
        <p className="product-description">{product.description}</p>
        <span className="product-price">{product.price.toLocaleString('ru-RU')} ₽</span>
        <div className="card-actions">
          <Button variant="secondary" onClick={() => onDetails(product)}>Подробнее</Button>
          <Button onClick={() => onAdd(product)}>В корзину</Button>
        </div>
      </div>
    </article>
  );
}
