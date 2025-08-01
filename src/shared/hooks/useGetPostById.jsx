// src/shared/hooks/useGetPostById.js
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getPostById as getPostByIdRequest } from "../../services/api";

export const useGetPostById = (id) => {
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPost = async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await getPostByIdRequest(id);
      if (result.success) {
        setPost(result.post);
      } else {
        setError(result.message);
        toast.error(result.message || "Error al obtener publicación");
      }
    } catch (err) {
      console.error("getPostById error:", err);
      setError(err.message);
      toast.error(err.message || "Error de red");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  return { post, isLoading, error, refetch: fetchPost };
};
