import { useCallback, useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const ORDER_STATUSES = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const EMPTY_PRODUCT = {
  name: '',
  description: '',
  price: '',
  category: 'study-guides',
  stock: 20,
  badge: 'Featured',
  image: '',
  imageData: ''
};

function AdminDashboardPage({ data: initialData }) {
  const { user: currentAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [dashboard, setDashboard] = useState(initialData || null);
  const [users, setUsers] = useState(initialData?.users || []);
  const [products, setProducts] = useState(initialData?.products || []);
  const [orders, setOrders] = useState(initialData?.orders || []);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(!initialData);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const [editingProductId, setEditingProductId] = useState(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);
  const [savingProduct, setSavingProduct] = useState(false);

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [dashRes, usersRes, productsRes, ordersRes, catRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/admin/users'),
        api.get('/products'),
        api.get('/admin/orders'),
        api.get('/products/categories')
      ]);
      setDashboard(dashRes.data);
      setUsers(usersRes.data);
      setProducts(productsRes.data);
      setOrders(ordersRes.data);
      setCategories(catRes.data);
    } catch (error) {
      setFeedback({ type: 'error', text: error.response?.data?.message || 'Failed to load admin data' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const showSuccess = (text) => {
    setFeedback({ type: 'success', text });
    setTimeout(() => setFeedback({ type: '', text: '' }), 3000);
  };

  const handleProductImageFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setProductForm((prev) => ({ ...prev, imageData: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = async (event) => {
    event.preventDefault();
    setSavingProduct(true);
    setFeedback({ type: '', text: '' });

    try {
      const payload = {
        name: productForm.name,
        description: productForm.description,
        price: Number(productForm.price),
        category: productForm.category,
        stock: Number(productForm.stock),
        badge: productForm.badge,
        image: productForm.image || undefined,
        imageData: productForm.imageData || undefined
      };

      if (editingProductId) {
        await api.put(`/products/${editingProductId}`, payload);
        showSuccess('Product updated successfully');
      } else {
        await api.post('/products', payload);
        showSuccess('Product added successfully');
      }

      setEditingProductId(null);
      setProductForm(EMPTY_PRODUCT);
      await loadAdminData();
    } catch (error) {
      setFeedback({ type: 'error', text: error.response?.data?.message || 'Unable to save product' });
    } finally {
      setSavingProduct(false);
    }
  };

  const startEditProduct = (product) => {
    setEditingProductId(product.id);
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
      badge: product.badge || '',
      image: product.image || '',
      imageData: ''
    });
    setActiveTab('products');
  };

  const handleDeleteProduct = async (productId) => {
    try {
      await api.delete(`/products/${productId}`);
      showSuccess('Product deleted');
      await loadAdminData();
    } catch (error) {
      setFeedback({ type: 'error', text: error.response?.data?.message || 'Unable to delete product' });
    }
  };

  const handleUpdateUser = async (userId, patch) => {
    try {
      await api.put(`/admin/users/${userId}`, patch);
      showSuccess('User updated');
      await loadAdminData();
    } catch (error) {
      setFeedback({ type: 'error', text: error.response?.data?.message || 'Unable to update user' });
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await api.delete(`/admin/users/${userId}`);
      showSuccess('User deleted');
      await loadAdminData();
    } catch (error) {
      setFeedback({ type: 'error', text: error.response?.data?.message || 'Unable to delete user' });
    }
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      await api.put(`/admin/orders/${orderId}/status`, { status });
      showSuccess(`Order ${orderId} updated to ${status}`);
      await loadAdminData();
    } catch (error) {
      setFeedback({ type: 'error', text: error.response?.data?.message || 'Unable to update order status' });
    }
  };

  if (loading && !dashboard) {
    return <div className="container section-block"><p>Loading admin panel...</p></div>;
  }

  const stats = dashboard?.stats || {};

  return (
    <div className="container section-block">
      <div className="section-header">
        <div>
          <span className="eyebrow">Administration</span>
          <h2>Admin Panel</h2>
        </div>

        <div className="admin-tabs">
          <button
            type="button"
            className={`filter-chip ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            type="button"
            className={`filter-chip ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Manage Products ({products.length})
          </button>
          <button
            type="button"
            className={`filter-chip ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Manage Users ({users.length})
          </button>
          <button
            type="button"
            className={`filter-chip ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            All Orders ({orders.length})
          </button>
        </div>
      </div>

      {feedback.text && <div className={`alert-banner ${feedback.type}`}>{feedback.text}</div>}

      {activeTab === 'overview' && (
        <>
          <div className="stats-grid dashboard-grid">
            <div className="stat-box"><strong>{stats.totalUsers ?? users.length}</strong><span>Users</span></div>
            <div className="stat-box"><strong>{stats.activeStudents ?? 0}</strong><span>Students</span></div>
            <div className="stat-box"><strong>{stats.totalCourses ?? 0}</strong><span>Courses</span></div>
            <div className="stat-box"><strong>{stats.totalProducts ?? products.length}</strong><span>Products</span></div>
            <div className="stat-box"><strong>{stats.totalOrders ?? orders.length}</strong><span>Store Orders</span></div>
            <div className="stat-box"><strong>{stats.storeRevenue || '$0.00'}</strong><span>Store Revenue</span></div>
            <div className="stat-box"><strong>{stats.revenue || '$0'}</strong><span>Total LMS Revenue</span></div>
          </div>

          <div className="panel-grid">
            <div className="detail-panel">
              <h3>Recent Orders</h3>
              {orders.slice(0, 4).map((order) => (
                <div key={order.id} className="list-card">
                  <div className="list-topline">
                    <strong>{order.id} · {order.customerDetails.fullName}</strong>
                    <span className={`status-pill ${order.status.toLowerCase()}`}>{order.status}</span>
                  </div>
                  <p>${Number(order.total).toFixed(2)} · {order.items.length} item(s)</p>
                </div>
              ))}
            </div>

            <div className="detail-panel">
              <h3>Store Inventory Snapshot</h3>
              {products.slice(0, 4).map((product) => (
                <div key={product.id} className="list-card">
                  <div className="list-topline">
                    <strong>{product.name}</strong>
                    <span>${Number(product.price).toFixed(2)}</span>
                  </div>
                  <p>Category: {product.category} · Stock: {product.stock}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'products' && (
        <div className="admin-two-col">
          <div className="detail-panel">
            <h3>{editingProductId ? 'Edit Product' : 'Add New Product'}</h3>
            <form onSubmit={handleSaveProduct} className="auth-form">
              <label>
                Product Name
                <input
                  value={productForm.name}
                  onChange={(e) => setProductForm((p) => ({ ...p, name: e.target.value }))}
                  required
                />
              </label>

              <div className="form-two-col">
                <label>
                  Category
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm((p) => ({ ...p, category: e.target.value }))}
                  >
                    {(categories.length
                      ? categories
                      : [{ id: 'study-guides', name: 'Study Guides' }]
                    ).map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Badge (optional)
                  <input
                    value={productForm.badge}
                    onChange={(e) => setProductForm((p) => ({ ...p, badge: e.target.value }))}
                    placeholder="Bestseller"
                  />
                </label>
              </div>

              <div className="form-two-col">
                <label>
                  Price (USD)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={productForm.price}
                    onChange={(e) => setProductForm((p) => ({ ...p, price: e.target.value }))}
                    required
                  />
                </label>

                <label>
                  Stock Quantity
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={productForm.stock}
                    onChange={(e) => setProductForm((p) => ({ ...p, stock: e.target.value }))}
                    required
                  />
                </label>
              </div>

              <label>
                Description
                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) => setProductForm((p) => ({ ...p, description: e.target.value }))}
                  required
                />
              </label>

              <label>
                Product Image URL
                <input
                  value={productForm.image}
                  onChange={(e) => setProductForm((p) => ({ ...p, image: e.target.value }))}
                  placeholder="https://..."
                />
              </label>

              <label>
                Or Upload Product Image
                <input type="file" accept="image/*" onChange={handleProductImageFile} />
              </label>

              {(productForm.imageData || productForm.image) && (
                <img
                  src={productForm.imageData || productForm.image}
                  alt="Preview"
                  className="admin-product-preview"
                />
              )}

              <div className="admin-form-actions">
                <button type="submit" className="button primary" disabled={savingProduct}>
                  {savingProduct ? 'Saving...' : editingProductId ? 'Update Product' : 'Add Product'}
                </button>
                {editingProductId && (
                  <button
                    type="button"
                    className="button secondary"
                    onClick={() => {
                      setEditingProductId(null);
                      setProductForm(EMPTY_PRODUCT);
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="detail-panel">
            <h3>Catalog Products</h3>
            <div className="admin-list-stack">
              {products.map((product) => (
                <div key={product.id} className="list-card admin-product-row">
                  <img src={product.image} alt={product.name} className="admin-thumb" />
                  <div className="admin-row-main">
                    <strong>{product.name}</strong>
                    <p>
                      ${Number(product.price).toFixed(2)} · {product.category} · Stock: {product.stock}
                    </p>
                  </div>
                  <div className="admin-row-actions">
                    <button
                      type="button"
                      className="button secondary small-btn"
                      onClick={() => startEditProduct(product)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="button danger-btn small-btn"
                      onClick={() => handleDeleteProduct(product.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="detail-panel">
          <h3>Manage Users</h3>
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const isSelf = currentAdmin?.id === u.id;
                  return (
                    <tr key={u.id}>
                      <td><strong>{u.name}</strong></td>
                      <td>{u.email}</td>
                      <td>
                        <select
                          value={u.role}
                          disabled={isSelf}
                          onChange={(e) => handleUpdateUser(u.id, { role: e.target.value })}
                        >
                          <option value="student">student</option>
                          <option value="instructor">instructor</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                      <td>
                        <span className={`status-pill ${u.isActive !== false ? 'confirmed' : 'cancelled'}`}>
                          {u.isActive !== false ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="table-actions">
                        <button
                          type="button"
                          className="button secondary small-btn"
                          disabled={isSelf}
                          onClick={() => handleUpdateUser(u.id, { isActive: u.isActive === false })}
                        >
                          {u.isActive !== false ? 'Deactivate' : 'Activate'}
                        </button>
                        <button
                          type="button"
                          className="button danger-btn small-btn"
                          disabled={isSelf}
                          onClick={() => handleDeleteUser(u.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="detail-panel">
          <h3>All Customer Orders</h3>
          {orders.length === 0 ? (
            <p className="muted-copy">No orders have been placed yet.</p>
          ) : (
            <div className="orders-stack">
              {orders.map((order) => (
                <div key={order.id} className="list-card admin-order-card">
                  <div className="list-topline">
                    <div>
                      <strong>{order.id}</strong> · {order.customerDetails.fullName} ({order.customerDetails.email})
                      <p className="muted-copy">
                        Ship to: {order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.postalCode}, {order.deliveryAddress.country}
                      </p>
                    </div>
                    <div className="admin-order-controls">
                      <strong>${Number(order.total).toFixed(2)}</strong>
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                        aria-label={`Order status for ${order.id}`}
                      >
                        {ORDER_STATUSES.map((statusOption) => (
                          <option key={statusOption} value={statusOption}>
                            {statusOption}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <p>
                    Items: {order.items.map((item) => `${item.name} (×${item.quantity})`).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default AdminDashboardPage;
