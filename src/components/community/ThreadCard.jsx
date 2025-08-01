// src/components/community/ThreadCard.jsx
import React from 'react';
import { Card, Button, Placeholder } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export const ThreadCard = ({ thread, loading }) => {
  if (loading) {
    return (
      <Card className="mb-3 rounded-3 shadow-sm">
        <Card.Body>
          <Placeholder as="h6" animation="glow">
            <Placeholder xs={8} />
          </Placeholder>
          <Placeholder as="p" animation="glow">
            <Placeholder xs={6} /> <Placeholder xs={4} />
          </Placeholder>
          <Placeholder.Button variant="primary" xs={3} />
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="mb-3 rounded-3 shadow-sm">
      <Card.Body>
        <h6 className="fw-bold">{thread.title}</h6>
        <p className="text-muted small mb-3">
          {new Date(thread.createdAt).toLocaleString()}
        </p>
        <Button
          as={Link}
          to={`/thread/${thread.id}`}
          size="sm"
          variant="outline-primary"
        >
          Ver comentarios
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ThreadCard;
