// src/components/start/PostList.jsx
import React, { useState, useMemo } from 'react';
import { Card, Image, Placeholder, Pagination } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';

const POSTS_PER_PAGE = 5;

const PostList = ({ posts = [], loading = false }) => {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  const pagedPosts = useMemo(() => {
    const start = (page - 1) * POSTS_PER_PAGE;
    return posts.slice(start, start + POSTS_PER_PAGE);
  }, [posts, page]);

  const skeletons = useMemo(() => {
    return Array.from({ length: POSTS_PER_PAGE }).map((_, i) => (
      <Card key={i} className="card-flat mb-4 fade-in-down">
        <Card.Body>
          <div className="d-flex align-items-center mb-3">
            <Placeholder className="placeholder-avatar me-2" animation="glow" />
            <div className="flex-grow-1">
              <Placeholder className="placeholder-text w-50 mb-1" animation="glow" />
              <Placeholder className="placeholder-text w-25" animation="glow" />
            </div>
          </div>
          <div>
            <Placeholder className="placeholder-text w-100 mb-1" animation="glow" />
            <Placeholder className="placeholder-text w-75" animation="glow" />
          </div>
        </Card.Body>
      </Card>
    ));
  }, []);

  return (
    <>
      {loading
        ? skeletons
        : pagedPosts.map(post => (
            <Card key={post.id} className="card-flat mb-4 fade-in-down">
              <Card.Header className="d-flex align-items-center bg-white border-0">
                <Image
                  src={logo}
                  roundedCircle
                  className="avatar-img me-2"
                  alt="avatar"
                />
                <div>
                  <Link
                    to={`/profile/${post.authorId}`}
                    className="fw-semibold text-dark hover-shadow"
                  >
                    {post.authorUsername}
                  </Link>
                  <div className="text-muted small">
                    {new Date(post.createdAt).toLocaleString()}
                  </div>
                </div>
              </Card.Header>
              <Card.Body className="pt-0">
                <Card.Text className="post-text mb-2">{post.content}</Card.Text>
                {post.imageUrl && (
                  <Card.Img
                    src={post.imageUrl}
                    alt="media"
                    className="media-img hover-shadow"
                  />
                )}
              </Card.Body>
            </Card>
          ))}

      {!loading && totalPages > 1 && (
        <Pagination className="justify-content-center mt-4">
          <Pagination.Prev
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
          />
          {Array.from({ length: totalPages }).map((_, i) => (
            <Pagination.Item
              key={i + 1}
              active={page === i + 1}
              onClick={() => setPage(i + 1)}
            >
              {i + 1}
            </Pagination.Item>
          ))}
          <Pagination.Next
            disabled={page === totalPages}
            onClick={() => setPage(p => p + 1)}
          />
        </Pagination>
      )}
    </>
  );
};

export default React.memo(PostList);
