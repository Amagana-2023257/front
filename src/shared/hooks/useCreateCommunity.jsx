// src/shared/hooks/useCreateCommunity.js
import { useState } from "react";
import toast from "react-hot-toast";
import { createCommunity as createCommunityRequest } from "../../services/api";

export const useCreateCommunity = () => {
  const [isLoading, setIsLoading] = useState(false);

  const createCommunity = async (formData) => {
    setIsLoading(true);
    try {
      const result = await createCommunityRequest(formData);
      if (result.success) {
        toast.success(result.message || "Comunidad creada");
        return result.community;
      } else {
        toast.error(result.message || "Error al crear comunidad");
        return null;
      }
    } catch (err) {
      console.error("createCommunity error:", err);
      toast.error(err.message || "Error de red");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { createCommunity, isLoading };
};
