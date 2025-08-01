// src/shared/hooks/useRegister.js
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { register as registerRequest } from '../../services/api';

export const useRegister = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const register = useCallback(async formData => {
    setIsLoading(true);
    try {
      const result = await registerRequest(formData);
      if (result.success) {
        toast.success(result.message);
        navigate('/auth');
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

  return { register, isLoading };
};
