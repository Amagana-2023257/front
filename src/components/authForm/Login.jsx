// src/components/authForm/Login.jsx
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { validateEmail, validatePassword, validateEmailMessage, validatePasswordMessage } from '../../shared/validators';
import { useLogin } from '../../shared/hooks/useLogin';

export const Login = ({ onSwitchToRegister }) => {
  const { login, isLoading } = useLogin();
  const [form, setForm] = useState({
    email:    { value:'', isValid:false, showError:false },
    password: { value:'', isValid:false, showError:false },
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]:{ ...f[name], value } }));
  };
  const handleBlur = e => {
    const { name, value } = e.target;
    const ok = name==='email' ? validateEmail(value) : validatePassword(value);
    setForm(f => ({ ...f, [name]:{ ...f[name], isValid:ok, showError:!ok }}));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (form.email.isValid && form.password.isValid) {
      await login(form.email.value.trim(), form.password.value);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="animate-slide-in-up" noValidate>
      <h3 className="text-center mb-4 animate-fade-in-down">Iniciar Sesión</h3>
      <div className="mb-3">
        <input
          name="email"
          type="email"
          placeholder="Correo electrónico"
          value={form.email.value}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`form-control ${form.email.showError?'is-invalid':''}`}
        />
        {form.email.showError && <div className="invalid-feedback">{validateEmailMessage}</div>}
      </div>
      <div className="mb-4">
        <input
          name="password"
          type="password"
          placeholder="Contraseña"
          value={form.password.value}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`form-control ${form.password.showError?'is-invalid':''}`}
        />
        {form.password.showError && <div className="invalid-feedback">{validatePasswordMessage}</div>}
      </div>
      <button type="submit" className="btn btn-primary w-100 mb-3" disabled={isLoading || !form.email.isValid || !form.password.isValid}>
        {isLoading ? 'Cargando...' : 'Iniciar Sesión'}
      </button>
      <div className="text-center">
        <button type="button" className="btn btn-link" onClick={onSwitchToRegister}>
          ¿No tienes cuenta? Regístrate
        </button>
      </div>
    </form>
  );
};

Login.propTypes = {
  onSwitchToRegister: PropTypes.func.isRequired,
};
