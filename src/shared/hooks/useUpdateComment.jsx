// src/shared/hooks/useUpdateComment.js
import { useState } from "react";
import toast from "react-hot-toast";
import { updateComment as updateCommentRequest } from "../../services/api";

export const useUpdateComment = () => {
  const [isLoading, setIsLoading] = useState(false);

  const updateComment = async (id, payload) => {
    setIsLoading(true);
    try {
      const result = await updateCommentRequest(id, payload);
      if (result.success) {
        toast.success(result.message || "Comentario actualizado");
        return result.comment;
      } else {
        toast.error(result.message || "Error al actualizar comentario");
        return null;
      }
    } catch (err) {
      console.error("updateComment error:", err);
      toast.error(err.message || "Error de red");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { updateComment, isLoading };
};
