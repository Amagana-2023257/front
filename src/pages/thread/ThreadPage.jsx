import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Spinner,
  Pagination
} from 'react-bootstrap';
import { FaComments } from 'react-icons/fa';
import NavBar from '../../components/nav/NavBar';
import MobileNav from '../../components/nav/MobileNav';
import { useUserDetails } from '../../shared/hooks/useUserDetails';
import {
  getThreadById,
  getCommentsByThread,
  createComment,
  updateComment,
  deleteComment
} from '../../services/api';
import CommentWithAuthor from '../../components/thread/CommentWithAuthor';

const COMMENTS_PER_PAGE = 8;

export default function ThreadPage() {
  const { threadId } = useParams();
  const { isAuthenticated, user } = useUserDetails();

  const [thread, setThread] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [page, setPage] = useState(1);

  const reloadComments = async () => {
    const r = await getCommentsByThread(threadId);
    if (r.success) setComments(r.comments);
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      const t = await getThreadById(threadId);
      if (t.success) setThread(t.thread);
      setLoading(false);
      await reloadComments();
    })();
  }, [threadId]);

  const handleCreate = async () => {
    const content = newComment.trim();
    if (!content) return;
    const r = await createComment({ threadId, content });
    if (r.success) {
      setNewComment('');
      setPage(1);
      await reloadComments();
    }
  };

  const handleUpdate = async (id, content) => {
    const r = await updateComment(id, { content });
    if (r.success) await reloadComments();
  };

  const handleDelete = async id => {
    const r = await deleteComment(id);
    if (r.success) await reloadComments();
  };

  const totalPages = Math.ceil(comments.length / COMMENTS_PER_PAGE);
  const pagedComments = comments.slice(
    (page - 1) * COMMENTS_PER_PAGE,
    page * COMMENTS_PER_PAGE
  );

  return (
    <>
      <div className="d-none d-lg-block"><NavBar /></div>
      <div className="d-lg-none"><MobileNav /></div>

      <Container fluid className="mt-4">
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            {loading ? (
              <div className="text-center my-5">
                <Spinner animation="border" />
              </div>
            ) : (
              <>
                {/* Hilo principal */}
                <Card className="card-flat mb-4 fade-in-down">
                  <Card.Header className="bg-white border-0">
                    <h4 className="mb-0 d-flex align-items-center">
                      <FaComments className="me-2 text-primary" />
                      {thread.title}
                    </h4>
                  </Card.Header>
                  <Card.Body>
                    <p>{thread.content}</p>
                  </Card.Body>
                </Card>

                {/* Nuevo comentario */}
                {isAuthenticated && (
                  <Card className="card-flat mb-4 fade-in-up">
                    <Card.Body>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        placeholder="Escribe un comentario..."
                        value={newComment}
                        onChange={e => setNewComment(e.target.value)}
                        className="flat-input"
                      />
                      <div className="text-end mt-2">
                        <Button
                          onClick={handleCreate}
                          disabled={!newComment.trim()}
                          variant="primary"
                        >
                          Comentar
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                )}

                {/* Lista de comentarios */}
                {pagedComments.map((c, i) => (
                  <div
                    key={c.id}
                    className="fade-in-up mb-3"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <CommentWithAuthor
                      comment={c}
                      previousAuthorId={i > 0 ? pagedComments[i - 1].authorId : null}
                      currentUserId={user.id}
                      onUpdate={handleUpdate}
                      onDelete={handleDelete}
                    />
                  </div>
                ))}

                {/* Paginación */}
                {totalPages > 1 && (
                  <Pagination className="justify-content-center mt-3">
                    <Pagination.Prev
                      disabled={page === 1}
                      onClick={() => setPage(p => p - 1)}
                    />
                    {[...Array(totalPages)].map((_, idx) => (
                      <Pagination.Item
                        key={idx + 1}
                        active={page === idx + 1}
                        onClick={() => setPage(idx + 1)}
                      >
                        {idx + 1}
                      </Pagination.Item>
                    ))}
                    <Pagination.Next
                      disabled={page === totalPages}
                      onClick={() => setPage(p => p + 1)}
                    />
                  </Pagination>
                )}
              </>
            )}
          </Col>
        </Row>
      </Container>
    </>
  );
}
