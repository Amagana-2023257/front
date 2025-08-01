// src/shared/hooks/useCreatePost.js
import { useState } from "react";
import toast from "react-hot-toast";
import { createPost as createPostRequest } from "../../services/api";

export const useCreatePost = () => {
  const [isLoading, setIsLoading] = useState(false);

  const createPost = async (payload) => {
    setIsLoading(true);
    try {
      const result = await createPostRequest(payload);
      if (result.success) {
        toast.success(result.message || "Publicación creada");
        return result.post;
      } else {
        toast.error(result.message || "Error al crear publicación");
        return null;
      }
    } catch (err) {
      console.error("createPost error:", err);
      toast.error(err.message || "Error de red");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { createPost, isLoading };
};
