import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getRegisteredUser, setRegisteredUser, setSession } from '../utils/storage';
import { validateAuthForm } from '../utils/validation';

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, errors } = validateAuthForm(email, password);
    const next = { ...errors };
    if (password !== confirm) {
      next.confirm = 'Passwords do not match.';
    }
    setFieldErrors(next);
    if (!valid || next.confirm) return;

    const existing = getRegisteredUser();
    if (existing) {
      toast.warning('An account already exists on this device. Log in instead.');
      return;
    }

    const normalized = email.trim().toLowerCase();
    setRegisteredUser(normalized, password);
    setSession(normalized);
    toast.success('Account created! Redirecting…');
    navigate('/', { replace: true });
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
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <h1 style={{ margin: '0 0 8px', fontSize: '1.8rem', fontWeight: '700' }}>Create account</h1>
          <p style={{ margin: '0', color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            Demo only — stored on this browser.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="label" htmlFor="reg-email">
            Email
          </label>
          <input
            id="reg-email"
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          {fieldErrors.email && (
            <p className="field-error">{fieldErrors.email}</p>
          )}

          <label className="label" htmlFor="reg-pass" style={{ marginTop: 20 }}>
            Password
          </label>
          <input
            id="reg-pass"
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
          {fieldErrors.password && (
            <p className="field-error">{fieldErrors.password}</p>
          )}

          <label className="label" htmlFor="reg-confirm" style={{ marginTop: 20 }}>
            Confirm password
          </label>
          <input
            id="reg-confirm"
            type="password"
            className="input"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
          />
          {fieldErrors.confirm && (
            <p className="field-error">{fieldErrors.confirm}</p>
          )}

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 32, fontSize: '1.05rem', padding: '14px' }}>
            Register
          </button>
        </form>

        <p style={{ marginTop: 20, textAlign: 'center', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
          Already have an account?{' '}
          <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}
