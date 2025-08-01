import React, { useState } from 'react';
import { ListGroup, Row, Col, Image, Button, Form, Placeholder } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { useGetUserById } from '../../shared/hooks/useGetUserById';

export default function CommentItem({
  comment,
  previousAuthorId,
  currentUserId,
  onUpdate,
  onDelete,
  className = '',
  style = {}
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(comment.content || '');
  const isOwner = comment.authorId === currentUserId;
  const time = new Date(comment.createdAt).toLocaleString();

  // Fetch author
  const { user: author, isLoading: authorLoading } = useGetUserById(comment.authorId);

  // Skeleton
  if (authorLoading || !author) {
    return (
      <ListGroup.Item className={`card-flat ${className}`} style={style}>
        <Row className="align-items-start">
          <Col xs="auto">
            <Placeholder as="div" className="placeholder-avatar-lg" animation="glow" />
          </Col>
          <Col>
            <Placeholder className="placeholder-bar-lg w-50 mb-2" animation="glow" />
            <Placeholder className="placeholder-bar-lg w-75 mb-2" animation="glow" />
            <Placeholder className="placeholder-bar-lg w-100" animation="glow" />
          </Col>
        </Row>
      </ListGroup.Item>
    );
  }

  // Guardar edición
  const save = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onUpdate(comment.id, trimmed);
    setEditing(false);
  };

  return (
    <ListGroup.Item className={`card-flat ${className}`} style={style}>
      <Row className="align-items-start">
        <Col xs="auto">
          <Link to={`/user/${comment.authorId}`}>
            <Image
              src={author.profilePicture}
              roundedCircle
              width={48}
              height={48}
              className="avatar-img hover-shadow"
            />
          </Link>
        </Col>
        <Col>
          {previousAuthorId !== comment.authorId && (
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <Link
                  to={`/user/${comment.authorId}`}
                  className="text-dark text-decoration-none hover-shadow"
                >
                  <strong>{author.name} {author.surname}</strong>
                </Link>{' '}
                <small className="text-muted">@{author.username}</small>
              </div>
              <small className="text-muted">{time}</small>
            </div>
          )}

          {editing ? (
            <>
              <Form.Control
                as="textarea"
                rows={2}
                className="flat-input mt-2"
                value={draft}
                onChange={e => setDraft(e.target.value)}
              />
              <div className="mt-2 text-end">
                <Button
                  variant="outline-secondary"
                  size="sm"
                  className="me-2"
                  onClick={() => {
                    setEditing(false);
                    setDraft(comment.content);
                  }}
                >
                  Cancelar
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={save}
                  disabled={!draft.trim()}
                >
                  Guardar
                </Button>
              </div>
            </>
          ) : (
            <>
              <p className="mt-2 mb-2">{comment.content}</p>
              {isOwner && (
                <div className="d-flex gap-2">
                  <Button variant="outline-primary" size="sm" onClick={() => setEditing(true)}>
                    <FaEdit className="me-1" /> Editar
                  </Button>
                  <Button variant="outline-danger" size="sm" onClick={() => onDelete(comment.id)}>
                    <FaTrash className="me-1" /> Eliminar
                  </Button>
                </div>
              )}
            </>
          )}
        </Col>
      </Row>
    </ListGroup.Item>
  );
}
