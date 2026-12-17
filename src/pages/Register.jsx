import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import PasswordInput from '../components/PasswordInput.jsx';
import { useAuth } from '../auth.jsx';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function strength(pw) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}
const LEVELS = [
  { label: 'Too weak', color: '#8a8d91' },
  { label: 'Weak', color: '#a5b4fc' },
  { label: 'Fair', color: '#6366f1' },
  { label: 'Good', color: '#4f46e5' },
  { label: 'Strong', color: '#312e81' },
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [f, setF] = useState({ firstName: '', lastName: '', userName: '', email: '', password: '', confirm: '', terms: false });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const s = strength(f.password);

  const validate = () => {
    const e = {};
    if (!f.firstName.trim()) e.firstName = 'First name is required.';
    if (!f.lastName.trim()) e.lastName = 'Last name is required.';
    if (!emailOk(f.email)) e.email = 'Enter a valid email address.';
    const un = f.userName.trim();
    if (un.length < 3 || un.length > 100) e.userName = 'User name must be 3 to 100 characters.';
    if (f.password.length < 8) e.password = 'Use at least 8 characters.';
    if (f.confirm !== f.password) e.confirm = 'Passwords do not match.';
    if (!f.terms) e.terms = 'You must accept the terms to continue.';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    setServerError('');
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    try {
      await register({
        userName: f.userName.trim(),
        email: f.email.trim(),
        password: f.password,
        firstName: f.firstName.trim(),
        lastName: f.lastName.trim(),
      });
      navigate('/dashboard');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const Err = ({ k }) => (errors[k] ? <div className="invalid-feedback d-block">{errors[k]}</div> : null);
  const cls = (k) => `form-control ${errors[k] ? 'is-invalid' : ''}`;

  return (
    <AuthLayout>
      <h2 className="mb-1">Create your account</h2>
      <p className="text-secondary mb-4">Join to start shopping and track your orders.</p>

      {serverError && (
        <div className="alert alert-danger py-2"><i className="bi bi-exclamation-circle me-2" />{serverError}</div>
      )}

      <form onSubmit={submit} noValidate>
        <div className="row g-3">
          <div className="col-sm-6">
            <label className="form-label fw-medium" htmlFor="fn">First name</label>
            <input id="fn" className={cls('firstName')} value={f.firstName} onChange={set('firstName')} autoComplete="given-name" />
            <Err k="firstName" />
          </div>
          <div className="col-sm-6">
            <label className="form-label fw-medium" htmlFor="ln">Last name</label>
            <input id="ln" className={cls('lastName')} value={f.lastName} onChange={set('lastName')} autoComplete="family-name" />
            <Err k="lastName" />
          </div>
          <div className="col-12">
            <label className="form-label fw-medium" htmlFor="un">User name</label>
            <input id="un" className={cls('userName')} placeholder="Choose a user name" value={f.userName}
              onChange={set('userName')} autoComplete="username" />
            <Err k="userName" />
          </div>
          <div className="col-12">
            <label className="form-label fw-medium" htmlFor="em">Email</label>
            <input id="em" type="email" className={cls('email')} placeholder="name@example.com"
              value={f.email} onChange={set('email')} autoComplete="email" />
            <Err k="email" />
          </div>
          <div className="col-sm-6">
            <label className="form-label fw-medium" htmlFor="pw">Password</label>
            <PasswordInput id="pw" value={f.password} onChange={set('password')} placeholder="Password"
              invalid={!!errors.password} autoComplete="new-password" />
            <Err k="password" />
          </div>
          <div className="col-sm-6">
            <label className="form-label fw-medium" htmlFor="cpw">Confirm password</label>
            <PasswordInput id="cpw" value={f.confirm} onChange={set('confirm')} placeholder="Confirm"
              invalid={!!errors.confirm} autoComplete="new-password" />
            <Err k="confirm" />
          </div>
        </div>

        {f.password && (
          <div className="mt-2">
            <div className="strength-bar"><div style={{ width: `${(s / 4) * 100}%`, background: LEVELS[s].color }} /></div>
            <div className="small text-secondary mt-1">Password strength: <strong>{LEVELS[s].label}</strong></div>
          </div>
        )}

        <div className="form-check mt-3 mb-4">
          <input id="terms" type="checkbox" className={`form-check-input ${errors.terms ? 'is-invalid' : ''}`} checked={f.terms} onChange={set('terms')} />
          <label htmlFor="terms" className="form-check-label small">
            I agree to the <a href="#" onClick={(e) => e.preventDefault()}>Terms of Use</a> and <a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a>.
          </label>
          <Err k="terms" />
        </div>

        <button className="btn btn-primary btn-lg w-100" disabled={busy}>
          {busy ? <span className="spinner-border spinner-border-sm me-2" /> : null}Create account
        </button>
      </form>

      <p className="text-center text-secondary mt-4 mb-0">
        Already registered? <Link to="/login" className="fw-semibold text-decoration-none">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
