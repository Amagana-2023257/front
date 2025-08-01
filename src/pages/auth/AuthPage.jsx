// src/pages/AuthPage.jsx
import React, { useState, useCallback } from 'react';
import { Login } from '../../components/authForm/Login';
import { Register } from '../../components/authForm/Register';

const leftPanelStyle = {
  backgroundImage: "url('https://digecur.mineduc.gob.gt/wp-content/uploads/2024/12/Nina-escribiendo-en-pizarra-1024x683.jpeg')",
  backgroundPosition: 'center center',
  backgroundSize: 'cover',
  backgroundRepeat: 'no-repeat',
  position: 'relative',
  height: '100%',
};

const overlayStyle = {
  position: 'absolute',
  top: 0, left: 0, right: 0, bottom: 0,
  background: 'linear-gradient(135deg, rgba(0,83,155,0.8) 0%, rgba(0,107,183,0.8) 100%)',
};

export const AuthPage = () => {
  const [mode, setMode] = useState('login');
  const switchToLogin    = useCallback(() => setMode('login'), []);
  const switchToRegister = useCallback(() => setMode('register'), []);

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="flex-grow-1 d-flex" style={{ minHeight: '100vh' }}>
        <div className="row g-0 w-100">
          {/* Left panel */}
          <div className="col-md-6 d-none d-md-block h-100">
            <div style={leftPanelStyle}>
              <div style={overlayStyle} />
              <div
                className="h-100 text-white d-flex flex-column justify-content-center px-5 animate-fade-in-down"
                style={{ position: 'relative', zIndex: 1 }}
              >
                <h2 className="fw-bold mb-3">Únete a nuestra comunidad</h2>
                <p>Comparte, conecta y descubre nuevos temas cada día.</p>
              </div>
            </div>
          </div>

          {/* Right form panel */}
          <div
            className="col-12 col-md-6 d-flex align-items-center justify-content-center px-3 h-100"
            style={{ backgroundColor: '#f8f9fa' }}
          >
            <div
              className="card shadow-lg border-0 animate-slide-in-up"
              style={{ width: '100%', maxWidth: 400, zIndex: 2 }}
            >
              <div className="card-body p-4">
                {mode === 'login'
                  ? <Login onSwitchToRegister={switchToRegister} />
                  : <Register onSwitchToLogin={switchToLogin} />
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
