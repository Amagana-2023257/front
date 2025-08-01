// src/shared/hooks/useGetThreadById.js
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getThreadById as getThreadByIdRequest } from "../../services/api";

export const useGetThreadById = (id) => {
  const [thread, setThread] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchThread = async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await getThreadByIdRequest(id);
      if (result.success) {
        setThread(result.thread);
      } else {
        setError(result.message);
        toast.error(result.message || "Error al obtener hilo");
      }
    } catch (err) {
      console.error("getThreadById error:", err);
      setError(err.message);
      toast.error(err.message || "Error de red");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchThread();
  }, [id]);

  return { thread, isLoading, error, refetch: fetchThread };
};
