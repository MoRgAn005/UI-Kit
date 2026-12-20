import './ProductCard.css';

export default function ProductCard({ title, image, price, children }) {
  return (
    <article className="product-card">
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <strong>{price}</strong>
      <div className="product-actions">{children}</div>
    </article>
  );
}
