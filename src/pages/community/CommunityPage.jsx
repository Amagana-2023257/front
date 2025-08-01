// src/pages/community/CommunityPage.jsx
import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Card,
  Placeholder,
  Image,
  Button,
  Form,
  Badge
} from 'react-bootstrap';
import { FaUsers, FaCommentDots } from 'react-icons/fa';
import NavBar from '../../components/nav/NavBar';
import MobileNav from '../../components/nav/MobileNav';
import { useUserDetails } from '../../shared/hooks/useUserDetails';
import { useGetUserById } from '../../shared/hooks/useGetUserById';
import { getCommunityById, getThreadsByCommunity } from '../../services/api';
import { useJoinCommunity } from '../../shared/hooks/useJoinCommunity';
import { useLeaveCommunity } from '../../shared/hooks/useLeaveCommunity';
import { useCreateThread } from '../../shared/hooks/useCreateThread';

// Skeletons reutilizables
const InfoSkeleton = () => (
  <Card className="card-flat p-3 mb-4 text-center">
    <Placeholder as="div" animation="glow">
      <Placeholder className="mx-auto rounded-circle mb-2" style={{ width: 80, height: 80 }} />
      <Placeholder xs={4} className="mx-auto" />
      <Placeholder xs={6} className="mx-auto mt-2" />
    </Placeholder>
  </Card>
);

const ThreadSkeletons = () =>
  Array.from({ length: 4 }).map((_, i) => (
    <Card key={i} className="card-flat mb-3 p-3">
      <Placeholder as="h5" animation="glow">
        <Placeholder xs={7} />
      </Placeholder>
      <Placeholder as="p" animation="glow">
        <Placeholder xs={10} />
      </Placeholder>
    </Card>
  ));

// Avatar de participante
const ParticipantAvatar = React.memo(({ userId, delay }) => {
  const { user, isLoading } = useGetUserById(userId);

  return (
    <div
      className="me-2 mb-2 fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      {isLoading || !user ? (
        <Placeholder
          animation="glow"
          style={{ width: 40, height: 40, borderRadius: '50%' }}
        />
      ) : (
        <Link to={`/user/${userId}`}>
          <Image
            src={user.profilePicture}
            roundedCircle
            width={40}
            height={40}
            className="hover-shadow"
          />
        </Link>
      )}
    </div>
  );
});

export const CommunityPage = () => {
  const { communityId } = useParams();
  const { isAuthenticated, user: me } = useUserDetails();
  const currentUserId = me?.id;

  const { joinCommunity, isLoading: joining } = useJoinCommunity();
  const { leaveCommunity, isLoading: leaving } = useLeaveCommunity();
  const { createThread, isLoading: creating } = useCreateThread();

  const [community, setCommunity] = useState(null);
  const [threads, setThreads] = useState([]);
  const [loadingComm, setLoadingComm] = useState(true);
  const [loadingThreads, setLoadingThreads] = useState(true);
  const [threadTitle, setThreadTitle] = useState('');
  const [threadContent, setThreadContent] = useState('');

  const isMember = community?.participants?.includes(currentUserId);

  // Obtener comunidad
  useEffect(() => {
    if (!communityId) return;
    setLoadingComm(true);
    getCommunityById(communityId)
      .then(r => r.success && setCommunity(r.community))
      .catch(console.error)
      .finally(() => setLoadingComm(false));
  }, [communityId]);

  // Obtener hilos
  useEffect(() => {
    if (!communityId) return;
    setLoadingThreads(true);
    getThreadsByCommunity(communityId)
      .then(r => r.success && setThreads(r.threads))
      .catch(console.error)
      .finally(() => setLoadingThreads(false));
  }, [communityId]);

  // Unirse o salir de comunidad
  const handleJoinLeave = async () => {
    if (!community) return;
    if (isMember) {
      if (await leaveCommunity(communityId)) {
        setCommunity(c => ({
          ...c,
          participants: c.participants.filter(id => id !== currentUserId)
        }));
      }
    } else {
      if (await joinCommunity(communityId)) {
        setCommunity(c => ({
          ...c,
          participants: [...(c.participants || []), currentUserId]
        }));
      }
    }
  };

  // Crear hilo
  const handleCreateThread = useCallback(async e => {
    e.preventDefault();
    if (!threadTitle.trim() || !threadContent.trim()) return;
    const newThread = await createThread({
      communityId,
      title: threadTitle,
      content: threadContent
    });
    if (newThread) {
      setThreads(t => [newThread, ...t]);
      setThreadTitle('');
      setThreadContent('');
    }
  }, [communityId, threadTitle, threadContent, createThread]);

  return (
    <>
      <div className="d-none d-lg-block"><NavBar /></div>
      <div className="d-lg-none"><MobileNav /></div>

      <Container fluid className="mt-4">
        <Row className="gx-4">
          {/* Sidebar desktop */}
          <Col lg={3} className="d-none d-lg-block">
            {loadingComm
              ? <InfoSkeleton />
              : community && (
                <Card className="card-flat p-3 mb-4">
                  <div className="text-center mb-3">
                    <Image
                      src={community.communityPicture}
                      roundedCircle
                      width={80}
                      height={80}
                      className="mb-2"
                    />
                    <h5 className="mb-1">#{community.name}</h5>
                    <p className="small text-muted">{community.description}</p>
                    <Badge bg="secondary">
                      <FaUsers className="me-1" />
                      {community.participants.length} miembros
                    </Badge>
                  </div>
                  {isAuthenticated && (
                    <Button
                      onClick={handleJoinLeave}
                      className="w-100 mb-3"
                      variant={isMember ? 'outline-danger' : 'primary'}
                      disabled={joining || leaving}
                    >
                      {joining || leaving
                        ? 'Procesando…'
                        : isMember
                          ? 'Salir'
                          : 'Unirse'}
                    </Button>
                  )}
                  <hr />
                  <h6 className="mb-2">Participantes</h6>
                  <div className="d-flex flex-wrap">
                    {community.participants.map((uid, i) => (
                      <ParticipantAvatar key={uid} userId={uid} delay={i * 50} />
                    ))}
                  </div>
                </Card>
              )}
          </Col>

          {/* Feed principal */}
          <Col xs={12} lg={6}>
            <Card className="card-flat mb-4 p-3">
              <div className="d-flex align-items-center mb-3">
                <FaCommentDots size={20} className="me-2 text-primary" />
                <h5 className="mb-0">Hilos en #{community?.name || ''}</h5>
              </div>

              {isAuthenticated && isMember && (
                <Form onSubmit={handleCreateThread} className="mb-4">
                  <Form.Group className="mb-2">
                    <Form.Control
                      type="text"
                      placeholder="Título del hilo..."
                      value={threadTitle}
                      onChange={e => setThreadTitle(e.target.value)}
                      disabled={creating}
                      className="flat-input"
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-2">
                    <Form.Control
                      as="textarea"
                      rows={3}
                      placeholder="¿Sobre qué quieres hablar?"
                      value={threadContent}
                      onChange={e => setThreadContent(e.target.value)}
                      disabled={creating}
                      className="flat-input"
                      required
                    />
                  </Form.Group>
                  <div className="text-end">
                    <Button type="submit" disabled={creating}>
                      {creating ? 'Publicando…' : 'Crear hilo'}
                    </Button>
                  </div>
                </Form>
              )}

              {loadingThreads
                ? <ThreadSkeletons />
                : threads.map(t => (
                  <Card key={t.id} className="card-flat mb-3 p-3">
                    <Link to={`/thread/${t.id}`} className="h6 text-decoration-none">
                      {t.title}
                    </Link>
                    <p className="text-muted small mb-2">
                      {new Date(t.createdAt).toLocaleString()}
                    </p>
                    <p className="mb-0">{t.content}</p>
                  </Card>
                ))}
            </Card>
          </Col>

          {/* Sidebar mobile */}
          <Col xs={12} className="d-lg-none">
            {loadingComm
              ? <InfoSkeleton />
              : community && (
                <Card className="card-flat p-3 mb-4">
                  <div className="text-center mb-2">
                    <Image
                      src={community.communityPicture}
                      roundedCircle
                      width={60}
                      height={60}
                    />
                    <h6 className="mt-2 mb-1">#{community.name}</h6>
                    <p className="small text-muted">{community.description}</p>
                  </div>
                  {isAuthenticated && (
                    <Button
                      onClick={handleJoinLeave}
                      className="w-100 mb-3"
                      variant={isMember ? 'outline-danger' : 'primary'}
                      disabled={joining || leaving}
                    >
                      {joining || leaving
                        ? 'Procesando…'
                        : isMember
                          ? 'Salir'
                          : 'Unirse'}
                    </Button>
                  )}
                  <hr />
                  <h6 className="mb-2">Participantes</h6>
                  <div className="d-flex flex-wrap">
                    {community.participants.map((uid, i) => (
                      <ParticipantAvatar key={uid} userId={uid} delay={i * 50} />
                    ))}
                  </div>
                </Card>
              )}
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default React.memo(CommunityPage);
