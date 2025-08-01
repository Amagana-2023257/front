// src/shared/hooks/useGetCommentsByThread.js
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getCommentsByThread as getCommentsByThreadRequest } from "../../services/api";

export const useGetCommentsByThread = (threadId) => {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchComments = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getCommentsByThreadRequest(threadId);
      if (result.success) {
        setComments(result.comments);
      } else {
        setError(result.message);
        toast.error(result.message || "Error al obtener comentarios");
      }
    } catch (err) {
      console.error("getCommentsByThread error:", err);
      setError(err.message);
      toast.error(err.message || "Error de red");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (threadId) fetchComments();
  }, [threadId]);

  return { comments, isLoading, error, refetch: fetchComments };
};
