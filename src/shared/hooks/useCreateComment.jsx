// src/shared/hooks/useCreateComment.js
import { useState } from "react";
import toast from "react-hot-toast";
import { createComment as createCommentRequest } from "../../services/api";

export const useCreateComment = () => {
  const [isLoading, setIsLoading] = useState(false);

  const createComment = async (payload) => {
    setIsLoading(true);
    try {
      const result = await createCommentRequest(payload);
      if (result.success) {
        toast.success(result.message || "Comentario creado");
        return result.comment;
      } else {
        toast.error(result.message || "Error al crear comentario");
        return null;
      }
    } catch (err) {
      console.error("createComment error:", err);
      toast.error(err.message || "Error de red");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { createComment, isLoading };
};
