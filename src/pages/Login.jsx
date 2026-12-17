import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import PasswordInput from '../components/PasswordInput.jsx';
import { useAuth } from '../auth.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) return setError('Enter your email or user name and password.');
    setBusy(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout>
      <h2 className="mb-1">Welcome back</h2>
      <p className="text-secondary mb-4">Sign in to continue shopping and manage your orders.</p>

      {error && (
        <div className="alert alert-danger d-flex align-items-center py-2" role="alert">
          <i className="bi bi-exclamation-circle me-2" />{error}
        </div>
      )}

      <form onSubmit={submit} noValidate>
        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-medium">Email or user name</label>
          <div className="input-group">
            <span className="input-group-text"><i className="bi bi-person" /></span>
            <input id="email" type="text" className="form-control" placeholder="name@example.com"
              value={form.email} onChange={set('email')} autoComplete="username" />
          </div>
        </div>

        <div className="mb-3">
          <div className="d-flex justify-content-between">
            <label htmlFor="password" className="form-label fw-medium">Password</label>
            <a href="#" className="small text-decoration-none" onClick={(e) => e.preventDefault()}>Forgot password?</a>
          </div>
          <PasswordInput id="password" value={form.password} onChange={set('password')}
            placeholder="Enter your password" autoComplete="current-password" />
        </div>

        <div className="form-check mb-4">
          <input id="remember" type="checkbox" className="form-check-input" checked={form.remember} onChange={set('remember')} />
          <label htmlFor="remember" className="form-check-label small">Keep me signed in</label>
        </div>

        <button className="btn btn-primary btn-lg w-100" disabled={busy}>
          {busy ? <span className="spinner-border spinner-border-sm me-2" /> : null}Sign in
        </button>
      </form>

      <p className="text-center text-secondary mt-4 mb-0">
        New here? <Link to="/register" className="fw-semibold text-decoration-none">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
