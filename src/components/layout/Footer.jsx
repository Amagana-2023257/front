// src/components/layout/Footer.jsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => (
  <footer className="footer-flat d-none d-md-block fade-in">
    <Container>
      <Row className="justify-content-center text-center gy-4 py-4">
        <Col md={6} lg={4}>
          <h5 className="fw-bold mb-3">Conexión Educativa</h5>
          <p className="mb-2 text-muted">
            Iniciativa Alpha de DIGECUR – MINEDUC.
          </p>
          <a
            href="https://digecur.mineduc.gob.gt/atencion-ciudadana/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Más información
          </a>
        </Col>
      </Row>
      <Row>
        <Col className="text-center border-top border-light pt-3 pb-2">
          <small className="text-muted">
            &copy; {new Date().getFullYear()} Conexión Educativa — Todos los derechos reservados.
          </small>
        </Col>
      </Row>
    </Container>
  </footer>
);

export default React.memo(Footer);
