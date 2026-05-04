import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getRegisteredUser, setSession } from '../utils/storage';
import { validateAuthForm } from '../utils/validation';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, errors } = validateAuthForm(email, password);
    setFieldErrors(errors);
    if (!valid) return;

    const user = getRegisteredUser();
    if (!user) {
      toast.error('No account found. Please register first.');
      return;
    }
    if (user.email !== email.trim().toLowerCase() || user.password !== password) {
      toast.error('Invalid email or password.');
      return;
    }

    setSession(email.trim().toLowerCase());
    toast.success('Welcome back!');
    navigate(from, { replace: true });
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ animation: 'pageFadeIn 0.5s ease' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: '64px', height: '64px', borderRadius: '20px', 
            background: 'var(--gradient-primary)', color: '#fff', fontSize: '2rem',
            marginBottom: '16px', boxShadow: 'var(--shadow-md)'
          }}>
            <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm0 2.22l7 3.89v4.89c0 4.54-2.77 8.58-7 9.87-4.23-1.29-7-5.33-7-9.87V8.11l7-3.89zM12 11a2.5 2.5 0 100-5 2.5 2.5 0 000 5zm0 1.5c-1.67 0-5 .83-5 2.5V17h10v-2c0-1.67-3.33-2.5-5-2.5z"/>
            </svg>
          </div>
          <h1 style={{ margin: '0 0 8px', fontSize: '1.8rem', fontWeight: '700' }}>Welcome back</h1>
          <p style={{ margin: '0', color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            Sign in to access your safety dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="label" htmlFor="login-email">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          {fieldErrors.email && (
            <p className="field-error">{fieldErrors.email}</p>
          )}

          <label className="label" htmlFor="login-pass" style={{ marginTop: 20 }}>
            Password
          </label>
          <input
            id="login-pass"
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          {fieldErrors.password && (
            <p className="field-error">{fieldErrors.password}</p>
          )}

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 32, fontSize: '1.05rem', padding: '14px' }}>
            Log in to Dashboard
          </button>
        </form>

        <p style={{ marginTop: 20, textAlign: 'center', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
          New here?{' '}
          <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
