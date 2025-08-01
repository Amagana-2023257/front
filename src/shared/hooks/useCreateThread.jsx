// src/shared/hooks/useCreateThread.js
import { useState } from "react";
import toast from "react-hot-toast";
import { createThread as createThreadRequest } from "../../services/api";

export const useCreateThread = () => {
  const [isLoading, setIsLoading] = useState(false);

  const createThread = async (payload) => {
    setIsLoading(true);
    try {
      const result = await createThreadRequest(payload);
      if (result.success) {
        toast.success(result.message || "Hilo creado");
        return result.thread;
      } else {
        toast.error(result.message || "Error al crear hilo");
        return null;
      }
    } catch (err) {
      console.error("createThread error:", err);
      toast.error(err.message || "Error de red");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { createThread, isLoading };
};
