// src/shared/hooks/useDeletePost.js
import { useState } from "react";
import toast from "react-hot-toast";
import { deletePost as deletePostRequest } from "../../services/api";

export const useDeletePost = () => {
  const [isLoading, setIsLoading] = useState(false);

  const deletePost = async (id) => {
    setIsLoading(true);
    try {
      const result = await deletePostRequest(id);
      if (result.success) {
        toast.success(result.message || "Publicación eliminada");
        return true;
      } else {
        toast.error(result.message || "Error al eliminar publicación");
        return false;
      }
    } catch (err) {
      console.error("deletePost error:", err);
      toast.error(err.message || "Error de red");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { deletePost, isLoading };
};
