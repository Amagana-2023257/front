import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Card,
  Image,
  Spinner,
  Nav,
  ListGroup
} from 'react-bootstrap';
import { FaUsers, FaLayerGroup } from 'react-icons/fa';
import NavBar from '../../components/nav/NavBar';
import MobileNav from '../../components/nav/MobileNav';
import { useGetUserById } from '../../shared/hooks/useGetUserById';
import { useGetAllPosts } from '../../shared/hooks/useGetAllPosts';
import { useGetAllCommunities } from '../../shared/hooks/useGetAllCommunities';

export default function UserPage() {
  const { userId } = useParams();
  const { user, isLoading: loadingUser } = useGetUserById(userId);
  const { posts: allPosts, isLoading: loadingPosts } = useGetAllPosts();
  const { communities, isLoading: loadingComms } = useGetAllCommunities();

  const [activeTab, setActiveTab] = useState('posts');

  if (loadingUser || !user) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" />
      </div>
    );
  }

  const userPosts = allPosts.filter(p => p.authorId === userId);
  const userCommunities = communities.filter(c => c.participants.includes(userId));

  return (
    <>
      <div className="d-none d-lg-block"><NavBar /></div>
      <div className="d-lg-none"><MobileNav /></div>

      {/* Banner y perfil */}
      <div className="position-relative" style={{ height: 200, backgroundColor: '#1DA1F2' }}>
        {user.bannerUrl && (
          <img
            src={user.bannerUrl}
            alt="Banner"
            style={{ width: '100%', height: 200, objectFit: 'cover' }}
          />
        )}
        <Image
          src={user.profilePicture || undefined}
          roundedCircle
          className="position-absolute"
          style={{
            width: 120,
            height: 120,
            bottom: -60,
            left: 20,
            border: '4px solid #fff'
          }}
          alt="Avatar"
        />
      </div>

      <Container style={{ marginTop: 80 }}>
        <Row>
          <Col xs={12} md={8} lg={6} className="mx-auto">
            {/* Cabecera usuario */}
            <div className="mb-3">
              <h4 className="mb-1">{user.name}</h4>
              <p className="text-muted">@{user.username}</p>
              <p>{user.bio}</p>
            </div>

            {/* Pestañas: posts y comunidades */}
            <Nav variant="tabs" activeKey={activeTab} onSelect={k => setActiveTab(k)} className="mb-3">
              <Nav.Item>
                <Nav.Link eventKey="posts">Publicaciones</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="communities">Comunidades</Nav.Link>
              </Nav.Item>
            </Nav>

            {/* Contenido según pestaña */}
            {activeTab === 'posts' && (
              loadingPosts ? (
                <div className="text-center py-5">
                  <Spinner animation="border" />
                </div>
              ) : userPosts.length ? (
                userPosts.map(post => (
                  <Card key={post.id} className="mb-3 border-0 shadow-sm">
                    <Card.Body className="p-3">
                      <div className="d-flex">
                        <Image
                          src={user.profilePicture || undefined}
                          roundedCircle
                          width={48}
                          height={48}
                          className="me-3"
                          alt="Avatar"
                        />
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between">
                            <div>
                              <strong>{user.name}</strong>{' '}
                              <span className="text-muted">@{user.username}</span>{' '}
                              <span className="text-muted">· {new Date(post.createdAt).toLocaleString()}</span>
                            </div>
                          </div>
                          <p className="mt-2 mb-0">{post.content}</p>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                ))
              ) : (
                <p className="text-center text-muted">Este usuario aún no ha publicado nada.</p>
              )
            )}

            {activeTab === 'communities' && (
              loadingComms ? (
                <div className="text-center py-5">
                  <Spinner animation="border" />
                </div>
              ) : userCommunities.length ? (
                <ListGroup>
                  {userCommunities.map(c => (
                    <ListGroup.Item
                      key={c.id}
                      action
                      as={Link}
                      to={`/community/${c.id}`}
                    >
                      <FaUsers className="me-2" /> <strong>#{c.name}</strong>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              ) : (
                <p className="text-center text-muted">No participa en ninguna comunidad.</p>
              )
            )}
          </Col>
        </Row>
      </Container>
    </>
  );
}
