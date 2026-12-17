import { useState } from 'react';

export default function PasswordInput({ id, value, onChange, placeholder, invalid, autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <div className="input-group has-validation">
      <span className="input-group-text"><i className="bi bi-lock" /></span>
      <input
        id={id}
        type={show ? 'text' : 'password'}
        className={`form-control has-end ${invalid ? 'is-invalid' : ''}`}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
      <button type="button" className="btn btn-eye" onClick={() => setShow(!show)} aria-label="Toggle password visibility">
        <i className={`bi ${show ? 'bi-eye-slash' : 'bi-eye'}`} />
      </button>
    </div>
  );
}
