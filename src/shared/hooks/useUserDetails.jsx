// src/shared/hooks/useUserDetails.js
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

export const useUserDetails = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState(() => {
    const stored = sessionStorage.getItem('userDetails');
    return stored ? JSON.parse(stored) : null;
  });

  // Limpia sesión y redirige
  const logout = useCallback(() => {
    sessionStorage.removeItem('userDetails');
    setSession(null);
    navigate('/login');
  }, [navigate]);

  const token = session?.token || null;
  const isAuthenticated = Boolean(token);

  // Decodifica el payload del JWT (parte central)
  let uid = null;
  if (token) {
    try {
      const [, payloadB64] = token.split('.');
      // atob obtiene la cadena JSON
      const payloadJson = atob(payloadB64);
      const payload = JSON.parse(payloadJson);
      uid = payload.uid;
    } catch (err) {
      console.warn('No se pudo decodificar el token para extraer uid', err);
    }
  }

  // Datos “planos” que venías almacenando
  const raw = session?.user || {};

  return {
    isAuthenticated,
    token,
    logout,
    user: {
      id: uid,                          // ← aquí tu UID descomprimido
      username: raw.username,
      email: raw.email,
      bio: raw.bio,
      role: raw.role,
      profilePicture: raw.profilePicture,
      name: raw.name,
      surname: raw.surname,
      dateOfBirth: raw.dateOfBirth,
      followersCount: raw.followersCount,
      followingCount: raw.followingCount,
    }
  };
};
