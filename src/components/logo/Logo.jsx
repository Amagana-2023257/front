// src/components/shared/Logo.jsx
import React from 'react';
import PropTypes from 'prop-types';
import logo from '../../assets/logo.png';

const Logo = ({ text }) => (
  <div className="logo-container">
    <img src={logo} alt="Escudo" className="logo-img hover-scale" />
    <span className="logo-text">{text}</span>
  </div>
);

Logo.propTypes = {
  text: PropTypes.string.isRequired,
};

export default React.memo(Logo);
