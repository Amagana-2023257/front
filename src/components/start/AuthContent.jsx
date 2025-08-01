// src/components/start/AuthContent.jsx
import React, { lazy, Suspense } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { useGetAllPosts } from '../../shared/hooks/useGetAllPosts';
import { useGetAllCommunities } from '../../shared/hooks/useGetAllCommunities';

const CommunityList = lazy(() => import('./CommunityList'));
const PostList = lazy(() => import('./PostList'));

const AuthContent = ({ user }) => {
  const { posts, isLoading: postsLoading } = useGetAllPosts();
  const { communities, isLoading: commLoading } = useGetAllCommunities();

  return (
    <Container fluid className="mt-4 fade-in">
      <Row className="g-4">
        {/* Sidebar de comunidades (desktop) */}
        <Col lg={3} className="d-none d-lg-block">
          <Suspense fallback={
            <div className="d-flex justify-content-center py-3">
              <Spinner animation="border" />
            </div>
          }>
            <CommunityList communities={communities} loading={commLoading} />
          </Suspense>
        </Col>

        {/* Lista de posts */}
        <Col xs={12} lg={6}>
          <Suspense fallback={
            <div className="d-flex justify-content-center py-3">
              <Spinner animation="border" />
            </div>
          }>
            <PostList posts={posts} loading={postsLoading} currentUser={user} />
          </Suspense>
        </Col>
      </Row>
    </Container>
  );
};

export default React.memo(AuthContent);
