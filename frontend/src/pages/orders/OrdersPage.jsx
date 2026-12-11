import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../../services/api';
import OrderStatusStepper from '../../components/OrderStatusStepper';

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const createdOrderId = location.state?.createdOrderId;

  useEffect(() => {
    api
      .get('/orders/my')
      .then((response) => setOrders(response.data))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container section-block">
      <div className="section-header">
        <div>
          <span className="eyebrow">Order Processing</span>
          <h2>Order History & Tracking</h2>
        </div>
        <Link to="/products" className="button secondary">Shop Store</Link>
      </div>

      {createdOrderId && (
        <div className="alert-banner success">
          Order <strong>{createdOrderId}</strong> placed successfully! Track your delivery status below.
        </div>
      )}

      {loading ? (
        <p>Loading your orders...</p>
      ) : orders.length === 0 ? (
        <div className="detail-panel empty-state">
          <h3>No orders yet</h3>
          <p className="muted-copy">Once you place an order in the LearnSphere Store, you can track its progress here.</p>
          <Link to="/products" className="button primary">Browse Store</Link>
        </div>
      ) : (
        <div className="orders-stack">
          {orders.map((order) => (
            <div key={order.id} className="detail-panel order-card">
              <div className="order-card-header">
                <div>
                  <strong>Order #{order.id}</strong>
                  <p className="muted-copy">
                    Placed on {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="order-header-right">
                  <span className={`status-pill ${order.status.toLowerCase()}`}>{order.status}</span>
                  <strong>${Number(order.total).toFixed(2)}</strong>
                </div>
              </div>

              <OrderStatusStepper status={order.status} />

              <div className="order-details-grid">
                <div>
                  <h4>Items</h4>
                  {order.items.map((item) => (
                    <div key={`${order.id}-${item.productId}`} className="order-item-mini">
                      <img src={item.image} alt={item.name} />
                      <div>
                        <strong>{item.name}</strong>
                        <small>{item.quantity} × ${Number(item.price).toFixed(2)}</small>
                      </div>
                      <span>${Number(item.lineTotal).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div>
                  <h4>Delivery Details</h4>
                  <p className="muted-copy">
                    <strong>{order.customerDetails.fullName}</strong><br />
                    {order.customerDetails.email} · {order.customerDetails.phone}<br />
                    {order.deliveryAddress.street}<br />
                    {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.postalCode}<br />
                    {order.deliveryAddress.country}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
