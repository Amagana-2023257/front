// src/shared/hooks/useLogin.js
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { login as loginRequest } from '../../services/api';

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    try {
      const result = await loginRequest({ email, password });
      if (result.success) {
        const { token, ...user } = result.userDetails;
        sessionStorage.setItem('userDetails', JSON.stringify({ token, user }));
        toast.success(result.message);
        navigate('/');
      } else {
        toast.error(result.message);
      }
    } catch (err) {
      console.error(err);
      toast.error('Error de red');
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  return { login, isLoading };
};
