import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((response) => setProduct(response.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async (goToCheckout = false) => {
    if (!product || product.stock <= 0) return;
    try {
      await addToCart(product, quantity);
      if (goToCheckout) {
        navigate('/cart');
      } else {
        setMessage('Added to your shopping cart!');
        setTimeout(() => setMessage(''), 2500);
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to add item to cart');
    }
  };

  if (loading) return <div className="container section-block"><p>Loading product...</p></div>;
  if (!product) {
    return (
      <div className="container section-block">
        <div className="detail-panel empty-state">
          <h3>Product not found</h3>
          <Link to="/products" className="button primary">Back to Store</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-block course-detail">
      <div className="breadcrumb-row">
        <Link to="/products">← Back to Store</Link>
      </div>

      <div className="detail-hero">
        <img src={product.image} alt={product.name} />
        <div className="detail-copy">
          <div className="course-tag-row">
            <span className="eyebrow">{product.category}</span>
            {product.badge && <span className="tag">{product.badge}</span>}
          </div>
          <h1>{product.name}</h1>
          <p>{product.description}</p>

          <div className="meta-list">
            <span>Rating: ★ {product.rating || 4.8}</span>
            <span>Availability: {product.stock > 0 ? `${product.stock} units in stock` : 'Out of stock'}</span>
          </div>

          <div className="product-price-lg">{formatPrice(product.price)}</div>

          {message && <div className="alert-banner success">{message}</div>}

          <div className="detail-actions">
            <div className="qty-control">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))}
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="button primary"
              disabled={product.stock <= 0}
              onClick={() => handleAddToCart(false)}
            >
              {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>

            <button
              type="button"
              className="button secondary"
              disabled={product.stock <= 0}
              onClick={() => handleAddToCart(true)}
            >
              Go to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;
