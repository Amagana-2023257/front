// src/shared/hooks/useUpdateCommunity.js
import { useState } from "react";
import toast from "react-hot-toast";
import { updateCommunity as updateCommunityRequest } from "../../services/api";

export const useUpdateCommunity = () => {
  const [isLoading, setIsLoading] = useState(false);

  const updateCommunity = async (id, payload) => {
    setIsLoading(true);
    try {
      const result = await updateCommunityRequest(id, payload);
      if (result.success) {
        toast.success(result.message || "Comunidad actualizada");
        return result.community;
      } else {
        toast.error(result.message || "Error al actualizar comunidad");
        return null;
      }
    } catch (err) {
      console.error("updateCommunity error:", err);
      toast.error(err.message || "Error de red");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { updateCommunity, isLoading };
};
