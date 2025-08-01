// src/pages/apoyoPage/ApoyoPage.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Container, Button, Spinner, Card } from 'react-bootstrap';
import html2canvas from 'html2canvas';
import { motion } from 'framer-motion';
import { useGetAllPosts } from '../../shared/hooks/useGetAllPosts';
import { useUserDetails } from '../../shared/hooks/useUserDetails';
import './ApoyoPage.css';

export default function ApoyoPage() {
  const { user } = useUserDetails();
  const { posts, isLoading } = useGetAllPosts();
  const [userPosts, setUserPosts] = useState([]);
  const captureRef = useRef(null);

  useEffect(() => {
    if (!isLoading) {
      setUserPosts(posts.filter(p => p.authorId === user.id));
    }
  }, [posts, isLoading, user.id]);

  const handleDownload = () => {
    if (!captureRef.current) return;
    html2canvas(captureRef.current, { useCORS: true, backgroundColor: null }).then(canvas => {
      const link = document.createElement('a');
      link.download = 'apoyo_captura.png';
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  // Determine grid columns based on number of posts
  const getGridTemplate = () => {
    if (userPosts.length <= 1) return '1fr';
    if (userPosts.length === 2) return '1fr 1fr';
    return 'repeat(auto-fit, minmax(220px, 1fr))';
  };

  return (
    <div className="apoyo-page" ref={captureRef}>
      <Container className="content-wrapper">
        <motion.h2
          className="title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          #YoApoyoConexionEducativa #FundacionKinal
        </motion.h2>

        {isLoading ? (
          <div className="spinner-wrapper">
            <Spinner animation="grow" variant="info" />
          </div>
        ) : (
          <div className="cards-grid" style={{ gridTemplateColumns: getGridTemplate() }}>
            {userPosts.map(post => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                whileHover={{ scale: 1.02, boxShadow: '0 8px 16px rgba(0,0,0,0.15)' }}
              >
                <Card className="post-card">
                  {post.postImageUrl && (
                    <Card.Img
                      variant="top"
                      src={post.postImageUrl}
                      className="post-image"
                      crossOrigin="anonymous"
                    />
                  )}
                  <Card.Body>
                    {post.description && (
                      <Card.Subtitle className="mb-2 text-muted">
                        {post.description}
                      </Card.Subtitle>
                    )}
                    <Card.Text className="post-text">{post.content}</Card.Text>
                  </Card.Body>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div whileHover={{ scale: 1.05 }} className="download-btn-wrapper">
          <Button size="lg" variant="primary" onClick={handleDownload}>
            📷 Descargar Captura
          </Button>
        </motion.div>
      </Container>
    </div>
  );
}