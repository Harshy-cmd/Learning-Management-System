import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';

function CartPage() {
  const { user } = useAuth();
  const { items, itemCount, subtotal, shipping, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="container section-block">
      <div className="section-header">
        <div>
          <span className="eyebrow">Shopping Cart</span>
          <h2>Your Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})</h2>
        </div>
        {items.length > 0 && (
          <button type="button" className="button secondary" onClick={clearCart}>
            Clear Cart
          </button>
        )}
      </div>

      {user ? (
        <p className="muted-copy">Synced to your account ({user.email}). Free shipping on orders $100+.</p>
      ) : (
        <p className="muted-copy">Sign in at checkout to sync your cart with your account and place an order.</p>
      )}

      {items.length === 0 ? (
        <div className="detail-panel empty-state">
          <h3>Your shopping cart is empty</h3>
          <p className="muted-copy">Explore LearnSphere study guides, hardware kits, and developer bundles.</p>
          <Link to="/products" className="button primary">Browse Store</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-list">
            {items.map((item) => (
              <div key={item.productId} className="detail-panel cart-item-row">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <span className="tag">{item.category}</span>
                  <Link to={`/products/${item.productId}`}>
                    <h3>{item.name}</h3>
                  </Link>
                  <p className="muted-copy">Unit price: {formatPrice(item.price)}</p>
                </div>

                <div className="cart-item-actions">
                  <div className="qty-control">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      disabled={item.stock && item.quantity >= item.stock}
                    >
                      +
                    </button>
                  </div>

                  <strong className="cart-line-total">{formatPrice(item.lineTotal)}</strong>

                  <button
                    type="button"
                    className="link-danger"
                    onClick={() => removeFromCart(item.productId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="detail-panel cart-summary-card">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</strong>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <button type="button" className="button primary full-width" onClick={handleCheckout}>
              {user ? 'Proceed to Checkout' : 'Login to Checkout'}
            </button>
            <Link to="/products" className="button secondary full-width">
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}

export default CartPage;
