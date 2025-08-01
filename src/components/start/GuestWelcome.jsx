// src/components/start/GuestWelcome.jsx
import React, { lazy, Suspense } from 'react';
import { Container, Row, Col, Alert, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const CommunitySidebar = lazy(() => import('./CommunitySidebar'));

const GuestWelcome = ({ communityLoading }) => (
  <Container fluid className="mt-4 fade-in">
    <Row className="g-4">
      <Col xs={12}>
        <Alert className="alert-flat text-center">
          <Alert.Heading>¡Bienvenido a Conexión Educativa!</Alert.Heading>
          Para ver el contenido real, por favor{' '}
          <Link to="/auth" className="alert-link">inicia sesión</Link> o{' '}
          <Link to="/auth" className="alert-link">crea una cuenta</Link>.
        </Alert>
      </Col>

      {/* Sidebar desktop */}
      <Col lg={3} className="d-none d-lg-block">
        <Suspense fallback={
          <div className="d-flex justify-content-center py-3">
            <Spinner animation="border" />
          </div>
        }>
          <CommunitySidebar communities={[]} loading={communityLoading} mobile={false} />
        </Suspense>
      </Col>

      {/* Sidebar mobile */}
      <Col xs={12} className="d-lg-none">
        <Suspense fallback={
          <div className="d-flex justify-content-center py-3">
            <Spinner animation="border" />
          </div>
        }>
          <CommunitySidebar communities={[]} loading={communityLoading} mobile={true} />
        </Suspense>
      </Col>

      {/* Aquí iría el feed o skeleton */}
      <Col xs={12} lg={6}>
        {/* PostList loading skeletons */}
      </Col>
    </Row>
  </Container>
);

export default React.memo(GuestWelcome);
