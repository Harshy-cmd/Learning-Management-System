import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

function CheckoutPage() {
  const { user } = useAuth();
  const { items, subtotal, shipping, total, refreshCart } = useCart();
  const navigate = useNavigate();

  const [customerDetails, setCustomerDetails] = useState({
    fullName: '',
    email: '',
    phone: ''
  });
  const [deliveryAddress, setDeliveryAddress] = useState({
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States'
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setCustomerDetails({
        fullName: user.name || '',
        email: user.email || '',
        phone: user.phone || ''
      });
      if (user.address) {
        setDeliveryAddress({
          street: user.address.street || '',
          city: user.address.city || '',
          state: user.address.state || '',
          postalCode: user.address.postalCode || '',
          country: user.address.country || 'United States'
        });
      }
    }
  }, [user]);

  const handlePlaceOrder = async (event) => {
    event.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const response = await api.post('/orders', {
        customerDetails,
        deliveryAddress
      });
      await refreshCart();
      navigate('/orders', { state: { createdOrderId: response.data.id } });
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Could not place your order');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container section-block">
        <div className="detail-panel empty-state">
          <h3>Your cart is empty</h3>
          <p className="muted-copy">Add items from the store before checking out.</p>
          <Link to="/products" className="button primary">Browse Store</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-block">
      <div className="section-header">
        <div>
          <span className="eyebrow">Checkout</span>
          <h2>Customer & Delivery Details</h2>
        </div>
        <Link to="/cart">← Back to Cart</Link>
      </div>

      {errorMsg && <div className="alert-banner error">{errorMsg}</div>}

      <div className="cart-layout">
        <form onSubmit={handlePlaceOrder} className="detail-panel auth-form">
          <h3>1. Customer Details</h3>
          <label>
            Full Name
            <input
              value={customerDetails.fullName}
              onChange={(e) => setCustomerDetails((p) => ({ ...p, fullName: e.target.value }))}
              required
            />
          </label>
          <div className="form-two-col">
            <label>
              Email Address
              <input
                type="email"
                value={customerDetails.email}
                onChange={(e) => setCustomerDetails((p) => ({ ...p, email: e.target.value }))}
                required
              />
            </label>
            <label>
              Phone Number
              <input
                value={customerDetails.phone}
                onChange={(e) => setCustomerDetails((p) => ({ ...p, phone: e.target.value }))}
                placeholder="+1 (555) 123-4567"
                required
              />
            </label>
          </div>

          <h3>2. Delivery Address</h3>
          <label>
            Street Address
            <input
              value={deliveryAddress.street}
              onChange={(e) => setDeliveryAddress((p) => ({ ...p, street: e.target.value }))}
              placeholder="123 Campus Way, Apt 4B"
              required
            />
          </label>
          <div className="form-two-col">
            <label>
              City
              <input
                value={deliveryAddress.city}
                onChange={(e) => setDeliveryAddress((p) => ({ ...p, city: e.target.value }))}
                required
              />
            </label>
            <label>
              State / Province
              <input
                value={deliveryAddress.state}
                onChange={(e) => setDeliveryAddress((p) => ({ ...p, state: e.target.value }))}
                required
              />
            </label>
          </div>
          <div className="form-two-col">
            <label>
              Postal Code
              <input
                value={deliveryAddress.postalCode}
                onChange={(e) => setDeliveryAddress((p) => ({ ...p, postalCode: e.target.value }))}
                required
              />
            </label>
            <label>
              Country
              <input
                value={deliveryAddress.country}
                onChange={(e) => setDeliveryAddress((p) => ({ ...p, country: e.target.value }))}
                required
              />
            </label>
          </div>

          <button type="submit" className="button primary full-width" disabled={submitting}>
            {submitting ? 'Placing Order...' : `Place Order · $${total.toFixed(2)}`}
          </button>
        </form>

        <aside className="detail-panel cart-summary-card">
          <h3>Order Summary</h3>
          <div className="checkout-items">
            {items.map((item) => (
              <div key={item.productId} className="checkout-item-line">
                <div>
                  <strong>{item.name}</strong>
                  <small>Qty: {item.quantity}</small>
                </div>
                <span>${item.lineTotal.toFixed(2)}</span>
              </div>
            ))}
          </div>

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
        </aside>
      </div>
    </div>
  );
}

export default CheckoutPage;
