import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function Layout({ children }) {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();

  return (
    <>
      <header className="topbar">
        <div className="container nav-wrap">
          <Link to="/" className="brand">
            <span className="brand-mark">L</span>
            LearnSphere
          </Link>

          <nav className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/products">Store</Link>
            {user && <Link to="/dashboard">Dashboard</Link>}
            {user && <Link to="/orders">Orders</Link>}
            {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
          </nav>

          <div className="nav-actions">
            <Link to="/cart" className="button secondary cart-nav-btn">
              Cart
              {itemCount > 0 && <span className="cart-count-pill">{itemCount}</span>}
            </Link>

            {user ? (
              <>
                <Link to="/profile" className="user-badge" title="Manage profile">
                  {user.avatarImage ? (
                    <img src={user.avatarImage} alt={user.name} className="user-badge-img" />
                  ) : (
                    <span>{user.avatar || user.name.slice(0, 2).toUpperCase()}</span>
                  )}
                  <div>
                    <strong>{user.name}</strong>
                    <small>{user.role}</small>
                  </div>
                </Link>
                <button className="button secondary" onClick={logout}>Logout</button>
              </>
            ) : (
              <Link to="/login" className="button primary">Login</Link>
            )}
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2026 LearnSphere. Learn with confidence.</p>
          <div className="chip-row">
            <Link to="/products" className="chip">Marketplace</Link>
            <Link to="/courses" className="chip">Courses</Link>
            <Link to="/admin/login" className="chip">Admin Portal</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Layout;
