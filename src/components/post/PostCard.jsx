// src/components/post/PostCard.jsx
import React, { useState } from 'react';
import {
  Card,
  Button,
  Form,
  Placeholder,
  Image,
  Modal
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaRegEdit, FaTrashAlt } from 'react-icons/fa';
import { useGetUserById } from '../../shared/hooks/useGetUserById';
import { useUserDetails } from '../../shared/hooks/useUserDetails';
import { useUpdatePost } from '../../shared/hooks/useUpdatePost';
import { useDeletePost } from '../../shared/hooks/useDeletePost';

const PostCard = ({ post }) => {
  const { user: author, isLoading: loadingAuthor } = useGetUserById(post.authorId);
  const { user } = useUserDetails();
  const { updatePost, isLoading: updating } = useUpdatePost();
  const { deletePost, isLoading: deleting } = useDeletePost();

  const showPlaceholder = loadingAuthor || !author;
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(post.content);
  const [editingContent, setEditingContent] = useState(post.content);
  const [showModal, setShowModal] = useState(false);
  const [deleted, setDeleted] = useState(false);

  if (deleted) return null;

  const startEdit = () => setIsEditing(true);
  const cancelEdit = () => {
    setEditingContent(content);
    setIsEditing(false);
  };

  const handleUpdate = async e => {
    e.preventDefault();
    const trimmed = editingContent.trim();
    if (!trimmed || updating) return;
    await updatePost(post.id, { content: trimmed });
    setContent(trimmed);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('¿Eliminar publicación?') && !deleting) {
      await deletePost(post.id);
      setDeleted(true);
    }
  };

  return (
    <>
      <Card className="card-flat mb-3 fade-in-up">
        <Card.Header className="d-flex align-items-center justify-content-between bg-white border-0">
          {showPlaceholder ? (
            <div className="d-flex align-items-center placeholder-glow">
              <Placeholder className="rounded-circle me-2" style={{ width: 40, height: 40 }} />
              <div className="flex-grow-1">
                <Placeholder className="col-4 me-2" />
                <Placeholder className="col-5" />
              </div>
            </div>
          ) : (
            <Link
              to={`/user/${post.authorId}`}
              className="d-flex align-items-center text-decoration-none text-dark hover-shadow"
            >
              <Image
                src={author.profilePicture}
                alt={`${author.name} ${author.surname}`}
                roundedCircle
                width={40}
                height={40}
                className="me-2"
              />
              <div>
                <strong>{author.name} {author.surname}</strong><br/>
                <small className="text-muted">
                  @{author.username} · {new Date(post.createdAt).toLocaleString()}
                </small>
              </div>
            </Link>
          )}

          {post.authorId === user.id && !showPlaceholder && (
            <div className="d-flex gap-2">
              <Button
                variant="outline-primary"
                className="btn-icon"
                onClick={startEdit}
                disabled={updating || deleting}
              >
                <FaRegEdit />
              </Button>
              <Button
                variant="outline-danger"
                className="btn-icon"
                onClick={handleDelete}
                disabled={deleting}
              >
                <FaTrashAlt />
              </Button>
            </div>
          )}
        </Card.Header>

        <Card.Body>
          {isEditing ? (
            <Form onSubmit={handleUpdate}>
              <Form.Control
                as="textarea"
                rows={3}
                value={editingContent}
                onChange={e => setEditingContent(e.target.value)}
                disabled={updating}
              />
              <div className="d-flex justify-content-end mt-2">
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={cancelEdit}
                  className="me-2"
                  disabled={updating}
                >
                  Cancelar
                </Button>
                <Button type="submit" size="sm" disabled={updating}>
                  {updating ? 'Guardando...' : 'Guardar'}
                </Button>
              </div>
            </Form>
          ) : (
            <>
              <Card.Text>{content}</Card.Text>
              {post.postImageUrl && (
                <Image
                  src={post.postImageUrl}
                  alt="post"
                  className="post-image-thumb"
                  onClick={() => setShowModal(true)}
                />
              )}
            </>
          )}
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Body className="p-0">
          {post.postImageUrl && <Image src={post.postImageUrl} alt="post-large" fluid />}
        </Modal.Body>
      </Modal>
    </>
  );
};

export default React.memo(PostCard);
