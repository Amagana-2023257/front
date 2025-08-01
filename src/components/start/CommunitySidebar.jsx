// src/components/start/CommunitySidebar.jsx
import React, { useMemo } from 'react';
import { Card, ListGroup, Placeholder } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const CommunitySidebar = ({ communities = [], loading = false, mobile = false }) => {
  // Memoizamos el renderizado de items o skeletons
  const content = useMemo(() => {
    if (loading) {
      return Array.from({ length: 5 }).map((_, i) => (
        <Placeholder
          key={i}
          as={mobile ? 'div' : 'p'}
          animation="glow"
          className="mb-2"
        >
          <Placeholder xs={mobile ? 6 : 8} />
        </Placeholder>
      ));
    }

    return communities.map(c =>
      mobile ? (
        <div key={c.id} className="mb-2">
          <Link to={`/community/${c.id}`} className="text-decoration-none hover-shadow">
            #{c.name}
          </Link>
        </div>
      ) : (
        <ListGroup.Item
          key={c.id}
          action
          as={Link}
          to={`/community/${c.id}`}
          className="py-2 hover-shadow"
        >
          <strong>#{c.name}</strong>
          <div className="text-muted small">{c.participants?.length || 0} miembros</div>
        </ListGroup.Item>
      )
    );
  }, [communities, loading, mobile]);

  return (
    <Card className="card-flat mb-4 fade-in">
      <Card.Body className="p-3">
        <h5 className={mobile ? 'h6' : 'h5'}>Comunidades</h5>
        <ListGroup variant={mobile ? undefined : 'flush'} className="mt-2">
          {content}
        </ListGroup>
      </Card.Body>
    </Card>
  );
};

export default React.memo(CommunitySidebar);
