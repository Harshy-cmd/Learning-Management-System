import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (product.stock <= 0 || adding) return;

    setAdding(true);
    try {
      await addToCart(product, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 1600);
    } catch (error) {
      console.error(error);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="course-card product-card">
      <Link to={`/products/${product.id}`} className="product-media-link">
        <img src={product.image} alt={product.name} />
      </Link>
      <div className="course-card-body">
        <div className="course-tag-row">
          <span className="tag">{product.category}</span>
          <span className="rating">★ {product.rating || 4.8}</span>
        </div>
        <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>
        <p>{product.description}</p>
        <div className="course-meta">
          <span>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span>
          <strong>{formatPrice(product.price)}</strong>
        </div>
        <div className="product-card-actions">
          <Link to={`/products/${product.id}`} className="button secondary small-btn">
            Details
          </Link>
          <button
            type="button"
            className="button primary small-btn"
            disabled={product.stock <= 0 || adding}
            onClick={handleAdd}
          >
            {product.stock <= 0 ? 'Sold out' : added ? 'Added ✓' : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
