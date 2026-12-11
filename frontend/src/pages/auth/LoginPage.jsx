import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function LoginPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({
    name: '',
    email: 'student@learnsphere.com',
    password: 'Password123',
    role: 'student'
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    setErrorMsg('');
  };

  const validateClient = () => {
    const errs = {};
    if (mode === 'register' && (!form.name || form.name.trim().length < 2)) {
      errs.name = 'Name must be at least 2 characters long';
    }
    if (!EMAIL_REGEX.test((form.email || '').trim())) {
      errs.email = 'Enter a valid email address';
    }
    if (!form.password || form.password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    } else if (mode === 'register' && (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password))) {
      errs.password = 'Password must include at least one letter and one number';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      let signedInUser;
      if (mode === 'login') {
        signedInUser = await login({ email: form.email.trim(), password: form.password });
      } else {
        signedInUser = await register({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          role: form.role
        });
      }
      navigate(signedInUser?.role === 'admin' ? '/admin' : '/dashboard');
    } catch (error) {
      const apiErrors = error.response?.data?.errors;
      if (apiErrors) setFieldErrors(apiErrors);
      setErrorMsg(error.response?.data?.message || 'Authentication failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container auth-shell">
      <div className="auth-card">
        <div className="auth-toggle">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => {
              setMode('login');
              setErrorMsg('');
              setFieldErrors({});
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            onClick={() => {
              setMode('register');
              setErrorMsg('');
              setFieldErrors({});
            }}
          >
            Register
          </button>
        </div>

        {errorMsg && <div className="alert-banner error">{errorMsg}</div>}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {mode === 'register' && (
            <label>
              Full name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                required
              />
              {fieldErrors.name && <small className="field-error">{fieldErrors.name}</small>}
            </label>
          )}

          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
            {fieldErrors.email && <small className="field-error">{fieldErrors.email}</small>}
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
            {fieldErrors.password && <small className="field-error">{fieldErrors.password}</small>}
          </label>

          {mode === 'register' && (
            <label>
              Role
              <select name="role" value={form.role} onChange={handleChange}>
                <option value="student">Student</option>
                <option value="instructor">Instructor</option>
              </select>
            </label>
          )}

          <button className="button primary full-width" type="submit" disabled={submitting}>
            {submitting ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <div className="auth-footer-link">
          <span>Administrator?</span>{' '}
          <Link to="/admin/login">Go to Admin Login →</Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
