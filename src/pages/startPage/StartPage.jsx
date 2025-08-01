// src/pages/start/StartPage.jsx
import React, { Suspense, lazy, useMemo } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Spinner,
  ListGroup,
  Button
} from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaUsers, FaFire, FaPlus, FaNewspaper } from 'react-icons/fa';
import { useUserDetails } from '../../shared/hooks/useUserDetails';
import { useGetAllCommunities } from '../../shared/hooks/useGetAllCommunities';

// Lazy-load para mejor performance
const NavBar = lazy(() => import('../../components/nav/NavBar'));
const MobileNav = lazy(() => import('../../components/nav/MobileNav'));
const PostsSection = lazy(() => import('../../components/post/PostsSection'));

const StartPage = () => {
  const { isAuthenticated, isLoading: loadingAuth } = useUserDetails();
  const { communities, isLoading: commLoading } = useGetAllCommunities();
  const navigate = useNavigate();

  // Calculamos trending solo cuando cambian las comunidades
  const trending = useMemo(() => {
    return [...communities]
      .sort((a, b) => (b.participants?.length || 0) - (a.participants?.length || 0))
      .slice(0, 5);
  }, [communities]);

  if (loadingAuth) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <Suspense fallback={<Spinner className="m-3" />}>
          <NavBar />
        </Suspense>
        <Container fluid className="mt-4 text-center">
          <Card className="p-4 mx-auto fade-in" style={{ maxWidth: '360px' }}>
            <FaNewspaper size={36} className="mb-2" />
            <Card.Title className="h5">Bienvenido a Conexión Educativa</Card.Title>
            <Card.Text className="mb-3">
              Para ver contenido, <Link to="/auth">inicia sesión</Link> o crea cuenta.
            </Card.Text>
            <Button
              as={Link}
              to="/auth"
              variant="primary"
              className="w-100"
            >
              Comenzar ahora
            </Button>
          </Card>
        </Container>
      </>
    );
  }

  return (
    <>
      {/* Desktop */}
      <div className="d-none d-lg-block">
        <Suspense fallback={<Spinner className="m-3" />}>
          <NavBar />
        </Suspense>
        <Container fluid className="mt-3 px-3">
          <Row>
            <Col lg={2} className="pe-2">
              <Card className="mb-3 fade-in">
                <Card.Header className="d-flex align-items-center">
                  <FaUsers className="me-2" /> Comunidades
                </Card.Header>
                {commLoading ? (
                  <div className="p-3 text-center"><Spinner /></div>
                ) : (
                  <ListGroup variant="flush">
                    {communities.map(c => (
                      <ListGroup.Item
                        key={c.id}
                        as={Link}
                        to={`/community/${c.id}`}
                        className="hover-shadow"
                      >
                        #{c.name} <small className="text-muted">({c.participants?.length})</small>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                )}
              </Card>

              <Card className="mb-3 fade-in">
                <Card.Header className="d-flex align-items-center">
                  <FaFire className="me-2" /> Trending
                </Card.Header>
                <ListGroup variant="flush">
                  {trending.map(c => (
                    <ListGroup.Item
                      key={c.id}
                      as={Link}
                      to={`/community/${c.id}`}
                      className="hover-shadow"
                    >
                      #{c.name}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>

              <Card className="fade-in">
                <Card.Body className="p-2">
                  <Button
                    variant="primary"
                    className="w-100"
                    onClick={() => navigate('/community/create-community')}
                  >
                    <FaPlus className="me-2" /> Crear comunidad
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={8} className="px-1 fade-in">
              <Suspense fallback={<Spinner className="m-3" />}>
                <PostsSection />
              </Suspense>
            </Col>

            <Col lg={2} />
          </Row>
        </Container>
      </div>

      {/* Mobile */}
      <div className="d-lg-none">
        <Suspense fallback={<Spinner className="m-3" />}>
          <MobileNav />
        </Suspense>
        <Container fluid className="mt-3 px-2">
          <Row className="g-2 mb-3">
            <Col xs={6}>
              <Card className="fade-in">
                <Card.Header className="d-flex align-items-center">
                  <FaUsers className="me-2" /> Comunidades
                </Card.Header>
                {commLoading ? (
                  <div className="p-3 text-center"><Spinner /></div>
                ) : (
                  <ListGroup variant="flush">
                    {communities.slice(0, 3).map(c => (
                      <ListGroup.Item
                        key={c.id}
                        as={Link}
                        to={`/community/${c.id}`}
                        className="hover-shadow"
                      >
                        #{c.name}
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                )}
              </Card>
            </Col>

            <Col xs={6}>
              <Card className="fade-in">
                <Card.Header className="d-flex align-items-center">
                  <FaFire className="me-2" /> Trending
                </Card.Header>
                <ListGroup variant="flush">
                  {trending.slice(0, 3).map(c => (
                    <ListGroup.Item
                      key={c.id}
                      as={Link}
                      to={`/community/${c.id}`}
                      className="hover-shadow"
                    >
                      #{c.name}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>
            </Col>
          </Row>

          <Row className="mb-3 fade-in">
            <Col>
              <Card className="text-center">
                <Card.Body className="p-2">
                  <Button
                    variant="primary"
                    className="w-100"
                    onClick={() => navigate('/community/create-community')}
                  >
                    <FaPlus className="me-1" /> Crear comunidad
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Suspense fallback={<Spinner className="m-3" />}>
            <PostsSection />
          </Suspense>
        </Container>
      </div>
    </>
  );
};

export default React.memo(StartPage);
