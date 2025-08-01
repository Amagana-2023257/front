// src/shared/hooks/useUpdatePost.js
import { useState } from "react";
import toast from "react-hot-toast";
import { updatePost as updatePostRequest } from "../../services/api";

export const useUpdatePost = () => {
  const [isLoading, setIsLoading] = useState(false);

  const updatePost = async (id, payload) => {
    setIsLoading(true);
    try {
      const result = await updatePostRequest(id, payload);
      if (result.success) {
        toast.success(result.message || "Publicación actualizada");
        return result.post;
      } else {
        toast.error(result.message || "Error al actualizar publicación");
        return null;
      }
    } catch (err) {
      console.error("updatePost error:", err);
      toast.error(err.message || "Error de red");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { updatePost, isLoading };
};
