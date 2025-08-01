// src/components/post/PostsSection.jsx
import React, { useState, useRef, useMemo, Suspense, lazy } from 'react';
import {
  Card,
  Button,
  Form,
  Spinner,
  Pagination
} from 'react-bootstrap';
import { FaPaperPlane, FaImage } from 'react-icons/fa';
import { useGetAllPosts } from '../../shared/hooks/useGetAllPosts';
import { useCreatePost } from '../../shared/hooks/useCreatePost';
import { useUserDetails } from '../../shared/hooks/useUserDetails';
import logoSrc from '../../assets/logo.png';

const PostCard = lazy(() => import('./PostCard'));
const PAGE_SIZE = 5;

const PostsSection = () => {
  const { user } = useUserDetails();
  const { posts, isLoading: loadingPosts, refetch } = useGetAllPosts();
  const { createPost } = useCreatePost();

  const [newContent, setNewContent] = useState('');
  const [newImages, setNewImages] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const fileInputRef = useRef(null);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return posts.slice(start, start + PAGE_SIZE);
  }, [posts, currentPage]);

  const totalPages = Math.ceil(posts.length / PAGE_SIZE);

  const createCollageBlob = files =>
    new Promise(resolve => {
      const canvas = document.createElement('canvas');
      const size = 800;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, size, size);

      const logo = new Image();
      logo.onload = () => {
        ctx.drawImage(logo, 10, 10, 80, 80);
        let offset = 0;
        files.slice(0, 4).forEach((file, idx) => {
          const img = new Image();
          img.onload = () => {
            const thumb = size / 2 - 40;
            const x = 20 + (idx % 2) * (thumb + 20) - offset;
            const y = 120 + Math.floor(idx / 2) * (thumb + 20) - offset;
            ctx.drawImage(img, x, y, thumb, thumb);
            offset += 10;
            if (idx === Math.min(files.length, 4) - 1) {
              ctx.strokeStyle = 'skyblue';
              ctx.lineWidth = 20;
              ctx.strokeRect(0, 0, size, size);
              ctx.fillStyle = 'skyblue';
              ctx.font = 'bold 24px sans-serif';
              ctx.fillText('Conéctate con Conexión Educativa', 100, 40);
              canvas.toBlob(blob => resolve(blob), 'image/jpeg');
            }
          };
          img.src = URL.createObjectURL(file);
        });
      };
      logo.src = logoSrc;
    });

  const handleCreate = async e => {
    e.preventDefault();
    if (!newContent.trim() && newImages.length === 0) return;
    const formData = new FormData();
    formData.append('content', newContent.trim());
    if (newImages.length) {
      const collage = await createCollageBlob(newImages);
      formData.append('postImage', collage, 'collage.jpg');
    }
    await createPost(formData);
    setNewContent('');
    setNewImages([]);
    setCurrentPage(1);
    refetch();
  };

  return (
    <>
      <Card className="card-flat mb-4 fade-in-down">
        <Form onSubmit={handleCreate} className="post-form">
          <Form.Group controlId="newPostContent">
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="¿Qué está pasando?"
              value={newContent}
              onChange={e => setNewContent(e.target.value)}
              className="flat-input"
            />
          </Form.Group>

          <div className="post-actions">
            <FaImage
              size={20}
              className="clickable-icon"
              onClick={() => fileInputRef.current.click()}
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="d-none"
              onChange={e =>
                setNewImages(Array.from(e.target.files).slice(0, 4))
              }
            />

            {newImages.length > 0 && (
              <div className="post-collage-container">
                {newImages.slice(0, 4).map((file, idx) => (
                  <img
                    key={idx}
                    src={URL.createObjectURL(file)}
                    alt=""
                    className={`post-preview-img position-${idx}`}
                  />
                ))}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              disabled={!newContent.trim() && newImages.length === 0}
            >
              <FaPaperPlane className="me-1" /> Conecta
            </Button>
          </div>
        </Form>
      </Card>

      {loadingPosts ? (
        <div className="d-flex justify-content-center py-5">
          <Spinner animation="border" />
        </div>
      ) : (
        <>
          {paginatedPosts.map(post => (
            <Suspense
              key={post.id}
              fallback={
                <div className="d-flex justify-content-center my-3">
                  <Spinner />
                </div>
              }
            >
              <PostCard post={post} />
            </Suspense>
          ))}

          {totalPages > 1 && (
            <Pagination className="justify-content-center mt-4">
              <Pagination.First
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
              />
              <Pagination.Prev
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              />
              {Array.from({ length: totalPages }).map((_, i) => (
                <Pagination.Item
                  key={i + 1}
                  active={currentPage === i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </Pagination.Item>
              ))}
              <Pagination.Next
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              />
              <Pagination.Last
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
              />
            </Pagination>
          )}
        </>
      )}
    </>
  );
};

export default React.memo(PostsSection);
