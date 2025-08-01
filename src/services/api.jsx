// src/services/api.jsx
import axios from 'axios';
import { logout } from '../shared/hooks/useLogout';

const apiClient = axios.create({
  baseURL: 'https://digecur-api.vercel.app/digecur/v1',
  timeout: 50000,
});

// ————————————————————————————————————
// 1) Interceptor de REQUEST: adjunta el JWT
// ————————————————————————————————————
apiClient.interceptors.request.use(
  (config) => {
    const stored = sessionStorage.getItem('userDetails');
    if (stored) {
      const { token } = JSON.parse(stored);
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


// ————————————————————————————————————
// 2) Interceptor de RESPONSE: manejar 401/403
// ————————————————————————————————————
apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err.response?.status;
    if (status === 401 || status === 403) {
      useLogout();
    }
    return Promise.reject(err);
  }
);

const handleError = (e) => ({
  error: true,
  message: e.response?.data?.message || e.message || 'Error desconocido',
});

// ========================================
// Autenticación
// ========================================
export const register = async (data) => {
  try {
    const { data: resp } = await apiClient.post('/auth/register', data);
    return resp;
  } catch (e) {
    return handleError(e);
  }
};

export const login = async (data) => {
  try {
    const { data: resp } = await apiClient.post('/auth/login', data);
    return resp;
  } catch (e) {
    return handleError(e);
  }
};

// ========================================
// Usuarios
// ========================================
export const getAllUsers = async () => {
  try {
    const { data } = await apiClient.get('/user');
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const getUserById = async (id) => {
  try {
    const { data } = await apiClient.get(`/user/${id}`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const updateUser = async (id, payload) => {
  try {
    const { data } = await apiClient.put(`/user/${id}`, payload);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const deactivateUser = async (id) => {
  try {
    const { data } = await apiClient.put(`/user/${id}/deactivate`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const deleteUser = async (id) => {
  try {
    const { data } = await apiClient.delete(`/user/${id}`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

// ========================================
// Comunidades
// ========================================
export const createCommunity = async (formData) => {
  try {
    const { data } = await apiClient.post('/community', formData);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const getAllCommunities = async () => {
  try {
    const { data } = await apiClient.get('/community');
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const getCommunityById = async (id) => {
  try {
    const { data } = await apiClient.get(`/community/${id}`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const joinCommunity = async (id) => {
  try {
    const { data } = await apiClient.post(`/community/${id}/join`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const leaveCommunity = async (id) => {
  try {
    const { data } = await apiClient.post(`/community/${id}/leave`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const updateCommunity = async (id, payload) => {
  try {
    const { data } = await apiClient.put(`/community/${id}`, payload);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const deleteCommunity = async (id) => {
  try {
    const { data } = await apiClient.delete(`/community/${id}`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

// ========================================
// Hilos (Threads)
// ========================================
export const createThread = async (payload) => {
  try {
    const { data } = await apiClient.post('/thread', payload);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const getThreadsByCommunity = async (communityId) => {
  try {
    const { data } = await apiClient.get(`/thread/community/${communityId}`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const getThreadById = async (id) => {
  try {
    const { data } = await apiClient.get(`/thread/${id}`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

// ========================================
// Comentarios
// ========================================
export const createComment = async (payload) => {
  try {
    const { data } = await apiClient.post('/comment', payload);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const getCommentsByThread = async (threadId) => {
  try {
    const { data } = await apiClient.get(`/comment/thread/${threadId}`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const updateComment = async (id, payload) => {
  try {
    const { data } = await apiClient.put(`/comment/${id}`, payload);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const deleteComment = async (id) => {
  try {
    const { data } = await apiClient.delete(`/comment/${id}`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

// ========================================
// Posts
// ========================================
export const createPost = async (payload) => {
  try {
    const { data } = await apiClient.post('/post', payload);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const getAllPosts = async () => {
  try {
    const { data } = await apiClient.get('/post');
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const getPostById = async (id) => {
  try {
    const { data } = await apiClient.get(`/post/${id}`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const updatePost = async (id, payload) => {
  try {
    const { data } = await apiClient.put(`/post/${id}`, payload);
    return data;
  } catch (e) {
    return handleError(e);
  }
};

export const deletePost = async (id) => {
  try {
    const { data } = await apiClient.delete(`/post/${id}`);
    return data;
  } catch (e) {
    return handleError(e);
  }
};
