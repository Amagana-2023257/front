// src/shared/hooks/useGetUserById.js
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getUserById as getUserByIdRequest } from "../../services/api";

export const useGetUserById = (id) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUser = async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await getUserByIdRequest(id);
      if (result.success) {
        setUser(result.user);
      } else {
        setError(result.message);
        toast.error(result.message || "Error al obtener usuario");
      }
    } catch (err) {
      console.error("getUserById error:", err);
      setError(err.message);
      toast.error(err.message || "Error de red");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  return { user, isLoading, error, refetch: fetchUser };
};
