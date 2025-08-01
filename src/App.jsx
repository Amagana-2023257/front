// src/App.jsx
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useRoutes } from 'react-router-dom';
import { routes } from './routes.jsx';
import { Toaster } from 'react-hot-toast';
import { Spinner, Container } from 'react-bootstrap';
import MobileNav from './components/nav/MobileNav.jsx';  // Importamos MobileNav

const Header = lazy(() => import('./components/layout/Header.jsx'));
const Footer = lazy(() => import('./components/layout/Footer.jsx'));

const App = React.memo(() => {
  const element = useRoutes(routes);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100 bg-white">
      {/* Header desktop */}
      <Suspense fallback={
        <div className="d-flex justify-content-center py-2">
          <Spinner animation="border" />
        </div>
      }>
        <Header />
      </Suspense>

      {/* Main: con padding-bottom para que el MobileNav no lo cubra */}
      <main className={`flex-grow-1 transition-opacity ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        <Container
          fluid
          className="py-4 px-2 border-top border-bottom border-light shadow-sm rounded pb-5 pb-lg-0"
        >
          {element}
        </Container>
      </main>

      {/* Footer desktop */}
      <div className="d-none d-lg-block">
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>

      {/* MobileNav fijo al fondo en móvil */}
      <div className="d-lg-none fixed-bottom">
        <MobileNav />
      </div>

      <Toaster position="top-center" reverseOrder={false} />
    </div>
  );
});

export default App;
