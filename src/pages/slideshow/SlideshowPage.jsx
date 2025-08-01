// src/pages/slideshow/SlideshowPage.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Container, Image, Spinner } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useGetAllPosts } from '../../shared/hooks/useGetAllPosts';
import { useGetAllUsers } from '../../shared/hooks/useGetAllUsers';
import logo from '../../assets/logo.png';
import './SlideshowPage.css';

const SLIDE_INTERVAL = 5000;
const POLL_INTERVAL = 5000;

export default function SlideshowPage() {
  const { posts: fetchedPosts, isLoading: loadingPosts, refetch } = useGetAllPosts();
  const { users, isLoading: loadingUsers } = useGetAllUsers();

  const [postsQueue, setPostsQueue] = useState([]);
  const [index, setIndex] = useState(0);

  const phrases = useMemo(
    () => Array.from({ length: 90 }, () => '#YoApoyoConexionEducativa'),
    []
  );

  // Inicializar y mantener cola de publicaciones
  useEffect(() => {
    if (fetchedPosts?.length) {
      setPostsQueue(prev => {
        if (!prev.length) return [...fetchedPosts];
        const newPosts = fetchedPosts.filter(
          p => !prev.some(existing => existing.id === p.id)
        );
        return [...prev, ...newPosts];
      });
    }
  }, [fetchedPosts]);

  // Polling cada X segundos para nuevas publicaciones
  useEffect(() => {
    const poll = setInterval(() => refetch && refetch(), POLL_INTERVAL);
    return () => clearInterval(poll);
  }, [refetch]);

  // Cambio automático de slide
  useEffect(() => {
    if (!postsQueue.length) return;
    const autoSlide = setInterval(() => {
      setIndex(i => (i + 1) % postsQueue.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(autoSlide);
  }, [postsQueue.length]);

  const prev = useCallback(
    () => setIndex(i => (i - 1 + postsQueue.length) % postsQueue.length),
    [postsQueue.length]
  );

  const next = useCallback(
    () => setIndex(i => (i + 1) % postsQueue.length),
    [postsQueue.length]
  );

  // Loading state
  if (loadingPosts || loadingUsers || !postsQueue.length || !users.length) {
    return (
      <div className="loader-container">
        <Spinner animation="grow" variant="primary" />
      </div>
    );
  }

  const post = postsQueue[index];
  const author = users.find(u => u.id === post.authorId) || {
    name: 'Autor desconocido',
    surname: '',
    bio: '',
    profilePicture: logo,
  };

  return (
    <Container fluid className="slideshow-page p-0">
      {/* Sidebar autor */}
      <aside className="sidebar">
        <Image src={logo} alt="Logo" className="app-logo mb-3" />
        <motion.div
          className="avatar-wrapper"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <Image
            src={author.profilePicture || logo}
            roundedCircle
            className="avatar"
          />
        </motion.div>
        <motion.h4
          className="author-name"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {author.name} {author.surname}
        </motion.h4>
        <motion.p
          className="author-bio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {author.bio || 'Sin biografía disponible'}
        </motion.p>
        <div className="created-by">Created by Angel Magaña</div>
        <div className="more-info">More info in C39</div>
      </aside>

      {/* Área principal slideshow */}
      <main className="content-area">
        <button className="nav left" onClick={prev} aria-label="Anterior">
          <FaChevronLeft size={24} />
        </button>
        <button className="nav right" onClick={next} aria-label="Siguiente">
          <FaChevronRight size={24} />
        </button>

        <AnimatePresence>
          <motion.div
            key={post.id}
            className="slide-container"
            initial={{ x: 200, opacity: 0, scale: 0.8 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: -200, opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            <Image
              src={post.postImageUrl || logo}
              alt="slide"
              className="slide-image"
              fluid
            />
            <motion.div
              className="progress-bar"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: SLIDE_INTERVAL / 1000, ease: 'linear' }}
            />
          </motion.div>
        </AnimatePresence>

        <motion.div
          key={`${post.id}-text`}
          className="text-block"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            key={index}
            className="slide-hashtag"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {phrases[index % phrases.length]}
          </motion.h2>
          <p className="slide-text">{post.content}</p>
        </motion.div>

        <div className="dots">
          {postsQueue.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === index ? 'active' : ''}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </main>
    </Container>
  );
}
