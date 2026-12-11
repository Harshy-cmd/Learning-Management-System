import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function AdminLoginPage() {
  const [form, setForm] = useState({
    email: 'admin@learnsphere.com',
    password: 'Password123'
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { adminLogin } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrorMsg('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      await adminLogin({ email: form.email.trim(), password: form.password });
      navigate('/admin');
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Admin login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container auth-shell">
      <div className="auth-card">
        <span className="eyebrow">Admin Portal</span>
        <h2 className="auth-title">Admin Sign In</h2>
        <p className="muted-copy">Manage users, store products, and customer orders.</p>

        {errorMsg && <div className="alert-banner error">{errorMsg}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Admin Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </label>

          <button className="button primary full-width" type="submit" disabled={submitting}>
            {submitting ? 'Signing in...' : 'Sign in to Admin Panel'}
          </button>
        </form>

        <div className="auth-footer-link">
          <Link to="/login">← Back to Student / Instructor Login</Link>
        </div>
      </div>
    </div>
  );
}

export default AdminLoginPage;
