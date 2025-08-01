// src/components/layout/Sidebar.jsx
import React, { useMemo } from 'react';
import { ListGroup, Placeholder } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useUserDetails } from '../../shared/hooks/useUserDetails';
import { useGetAllCommunities } from '../../shared/hooks/useGetAllCommunities';

const Sidebar = () => {
  const { isAuthenticated } = useUserDetails();
  const { communities, isLoading } = useGetAllCommunities();

  // Si no está autenticado o aún carga, mostramos placeholder
  if (!isAuthenticated || isLoading) {
    return (
      <ListGroup className="sidebar-list fade-in">
        {Array.from({ length: 5 }).map((_, idx) => (
          <ListGroup.Item key={idx} className="pb-2 pt-2">
            <Placeholder as="div" animation="glow">
              <Placeholder xs={10} />
            </Placeholder>
          </ListGroup.Item>
        ))}
      </ListGroup>
    );
  }

  // Memoizamos la lista para no recalcularla en cada render
  const items = useMemo(() => {
    return communities.map(c => (
      <ListGroup.Item
        key={c.id}
        action
        as={Link}
        to={`/community/${c.id}`}
        className="hover-shadow py-2"
      >
        {c.name}
      </ListGroup.Item>
    ));
  }, [communities]);

  return (
    <ListGroup className="sidebar-list fade-in">
      {items}
    </ListGroup>
  );
};

export default React.memo(Sidebar);
