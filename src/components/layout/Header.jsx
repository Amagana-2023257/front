// src/components/layout/Header.jsx
import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';

const Header = () => (
  <Navbar expand="lg" className="header-flat fade-in py-2">
    <Container fluid>
      <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
        <img src={logo} alt="Conexión Educativa" className="logo-img" />
        <span className="logo-text">Conexión Educativa</span>
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="header-navbar-nav" className="border-0" />
      <Navbar.Collapse id="header-navbar-nav">
        <Nav className="ms-auto">
          {/* placeholder para futuros Nav.Links */}
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

export default React.memo(Header);
