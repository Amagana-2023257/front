// src/components/nav/NavBar.jsx
import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';
import { useUserDetails } from '../../shared/hooks/useUserDetails';

const NavBar = () => {
  const { isAuthenticated, user, logout } = useUserDetails();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/auth');
  };

  return (
    <Navbar expand="lg" className="navbar-flat fade-in">
      <Container fluid>
        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-medium"
        >
          {isAuthenticated
            ? `Bienvenido, ${user.name || user.username}`
            : 'Conexión Educativa'}
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" className="border-0" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            <Nav.Link
              href="https://digecur.mineduc.gob.gt/atencion-ciudadana/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link-flat"
            >
              Más info
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/apoyo"
              className="nav-link-flat"
            >
              Apoyo
            </Nav.Link>
          </Nav>

          <Nav className="ms-auto align-items-center">
            {!isAuthenticated ? (
              <Button
                as={Link}
                to="/auth"
                variant="outline-primary"
                size="sm"
              >
                Iniciar Sesión
              </Button>
            ) : (
              <>
                <Nav.Link
                  as={Link}
                  to="/profile"
                  className="d-flex align-items-center nav-link-flat"
                >
                  {user.profilePicture ? (
                    <img
                      src={user.profilePicture}
                      alt="Perfil"
                      className="profile-img"
                    />
                  ) : (
                    <FaUserCircle size={32} className="text-muted" />
                  )}
                </Nav.Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                >
                  Cerrar Sesión
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default React.memo(NavBar);
