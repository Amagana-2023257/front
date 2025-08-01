// src/components/authForm/Register.jsx

import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import toast from 'react-hot-toast';
import { useRegister } from '../../shared/hooks/useRegister';
import {
  validateEmail,
  validateUsername,
  validateEmailMessage,
  validateUsernameMessage
} from '../../shared/validators';

const initialField = { value: '', isValid: false, error: '' };
const initialForm = {
  name:           { ...initialField },
  surname:        { ...initialField },
  username:       { ...initialField },
  email:          { ...initialField },
  password:       { ...initialField },
  dateOfBirth:    { value: '', isValid: true,  error: '' },
  bio:            { value: '', isValid: true,  error: '' },
  profilePicture: { file: null,   isValid: false, error: '' },
};

export const Register = ({ onSwitchToLogin }) => {
  const { register, isLoading } = useRegister();
  const [form, setForm] = useState(initialForm);
  const [preview, setPreview] = useState(null);

  const clearError = name => {
    setForm(f => ({ ...f, [name]: { ...f[name], error: '' } }));
  };

  const handleChange = useCallback(e => {
    const { name, value, files } = e.target;
    if (name === 'profilePicture') {
      const file = files[0] || null;
      let error = '';
      let isValid = false;
      if (!file) {
        error = 'La foto de perfil es requerida';
      } else if (!file.type.startsWith('image/')) {
        error = 'Solo se aceptan imágenes';
      } else {
        isValid = true;
      }
      setForm(f => ({ ...f, profilePicture: { file, isValid, error } }));
    } else {
      setForm(f => ({ ...f, [name]: { ...f[name], value } }));
      clearError(name);
    }
  }, []);

  const isStrongPassword = pwd =>
    /^(?=.{8,})(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W)/.test(pwd);

  const handleBlur = useCallback(e => {
    const { name, value } = e.target;
    let error = '', isValid = true;
    switch (name) {
      case 'name':
      case 'surname':
        if (!value.trim()) { isValid = false; error = 'Requerido'; }
        break;
      case 'username':
        if (!value.trim()) { isValid = false; error = 'Usuario requerido'; }
        else if (value.length < 3) { isValid = false; error = 'Mínimo 3 caracteres'; }
        else if (!validateUsername(value)) { isValid = false; error = validateUsernameMessage; }
        break;
      case 'email':
        if (!value.trim()) { isValid = false; error = 'Email requerido'; }
        else if (!validateEmail(value)) { isValid = false; error = validateEmailMessage; }
        break;
      case 'password':
        if (!value) { isValid = false; error = 'Contraseña requerida'; }
        else if (!isStrongPassword(value)) {
          isValid = false;
          error = 'Mín 8 caracteres, incluye mayúsculas, minúsculas, números y símbolos';
        }
        break;
      case 'dateOfBirth':
        if (value && isNaN(Date.parse(value))) { isValid = false; error = 'Fecha inválida'; }
        break;
      case 'bio':
        if (value.length > 160) { isValid = false; error = 'Máximo 160 caracteres'; }
        break;
      default:
        break;
    }
    setForm(f => ({ ...f, [name]: { ...f[name], isValid, error } }));
  }, []);

  useEffect(() => {
    if (form.profilePicture.file) {
      const url = URL.createObjectURL(form.profilePicture.file);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreview(null);
  }, [form.profilePicture.file]);

  const handleSubmit = async e => {
    e.preventDefault();

    // Trigger blur validation on all fields
    ['name','surname','username','email','password','dateOfBirth','bio']
      .forEach(field => handleBlur({ target: { name: field, value: form[field].value } }));

    if (!form.profilePicture.isValid) {
      toast.error(form.profilePicture.error || 'La foto de perfil es requerida');
      return;
    }

    // Check overall validity
    const allValid = Object.entries(form).every(([key, fld]) => {
      if (key === 'profilePicture') return fld.isValid;
      if (key === 'dateOfBirth' || key === 'bio') return fld.isValid;
      return fld.isValid && fld.value.trim() !== '';
    });

    if (!allValid) {
      toast.error('Corrige los errores antes de enviar');
      return;
    }

    // Prepare form data
    const fd = new FormData();
    fd.append('name',        form.name.value.trim());
    fd.append('surname',     form.surname.value.trim());
    fd.append('username',    form.username.value.trim());
    fd.append('email',       form.email.value.trim());
    fd.append('password',    form.password.value);
    if (form.dateOfBirth.value) fd.append('dateOfBirth', form.dateOfBirth.value);
    if (form.bio.value.trim()) fd.append('bio', form.bio.value.trim());
    fd.append('profilePicture', form.profilePicture.file);

    const result = await register(fd);

    // If successful, reload the page
    if (result?.success) {
      window.location.reload();
      return;
    }

    // Otherwise, map server errors
    if (result?.error && Array.isArray(result.errors)) {
      const newForm = { ...form };
      result.errors.forEach(err => {
        if (newForm[err.param]) {
          newForm[err.param].error = err.msg;
          newForm[err.param].isValid = false;
        }
      });
      setForm(newForm);
      toast.error('Corrige los errores del formulario');
    }
  };

  return (
    <form onSubmit={handleSubmit} encType="multipart/form-data" noValidate>
      <div className="text-center mb-4">
        <input
          type="file"
          id="profilePicture"
          name="profilePicture"
          accept="image/*"
          className="d-none"
          onChange={handleChange}
        />
        <label
          htmlFor="profilePicture"
          className="d-inline-block rounded-circle bg-secondary mb-2"
          style={{ width: 100, height: 100, overflow: 'hidden', cursor: 'pointer' }}
        >
          {preview
            ? <img src={preview} alt="avatar" className="w-100 h-100 object-fit-cover" />
            : <span style={{ lineHeight: '100px', color: '#fff', fontSize: 24 }}>📷</span>
          }
        </label>
        {form.profilePicture.error && (
          <div className="text-danger small">{form.profilePicture.error}</div>
        )}
        <h3 className="fw-bold">Crea tu conexion educativa!</h3>
      </div>

      {[
        { name: 'name',        placeholder: 'Nombre' },
        { name: 'surname',     placeholder: 'Apellido' },
        { name: 'username',    placeholder: 'Usuario' },
        { name: 'email',       placeholder: 'Correo electrónico', type: 'email' },
        { name: 'password',    placeholder: 'Contraseña',        type: 'password' },
        { name: 'dateOfBirth', placeholder: 'Fecha de nacimiento', type: 'date' },
      ].map(({ name, placeholder, type }) => (
        <div key={name} className="mb-3">
          <input
            name={name}
            type={type || 'text'}
            placeholder={placeholder}
            value={form[name].value}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-control ${form[name].error ? 'is-invalid' : ''}`}
          />
          {form[name].error && (
            <div className="invalid-feedback">{form[name].error}</div>
          )}
        </div>
      ))}

      <div className="mb-3">
        <textarea
          name="bio"
          placeholder="Biografía (opcional, max 160 caracteres)"
          value={form.bio.value}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`form-control ${form.bio.error ? 'is-invalid' : ''}`}
          rows={3}
        />
        {form.bio.error && (
          <div className="invalid-feedback">{form.bio.error}</div>
        )}
      </div>

      <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
        {isLoading ? 'Registrando...' : 'Crear Cuenta'}
      </button>

      <div className="text-center mt-3">
        <button type="button" className="btn btn-link" onClick={onSwitchToLogin}>
          ¿Ya tienes cuenta? Inicia Sesión
        </button>
      </div>
    </form>
  );
};

Register.propTypes = {
  onSwitchToLogin: PropTypes.func.isRequired,
};

export default Register;
