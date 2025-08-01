// src/shared/hooks/useDeleteComment.js
import { useState } from "react";
import toast from "react-hot-toast";
import { deleteComment as deleteCommentRequest } from "../../services/api";

export const useDeleteComment = () => {
  const [isLoading, setIsLoading] = useState(false);

  const deleteComment = async (id) => {
    setIsLoading(true);
    try {
      const result = await deleteCommentRequest(id);
      if (result.success) {
        toast.success(result.message || "Comentario eliminado");
        return true;
      } else {
        toast.error(result.message || "Error al eliminar comentario");
        return false;
      }
    } catch (err) {
      console.error("deleteComment error:", err);
      toast.error(err.message || "Error de red");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { deleteComment, isLoading };
};
