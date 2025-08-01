// src/shared/hooks/useDeleteCommunity.js
import { useState } from "react";
import toast from "react-hot-toast";
import { deleteCommunity as deleteCommunityRequest } from "../../services/api";

export const useDeleteCommunity = () => {
  const [isLoading, setIsLoading] = useState(false);

  const deleteCommunity = async (id) => {
    setIsLoading(true);
    try {
      const result = await deleteCommunityRequest(id);
      if (result.success) {
        toast.success(result.message || "Comunidad eliminada");
        return true;
      } else {
        toast.error(result.message || "Error al eliminar comunidad");
        return false;
      }
    } catch (err) {
      console.error("deleteCommunity error:", err);
      toast.error(err.message || "Error de red");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { deleteCommunity, isLoading };
};
