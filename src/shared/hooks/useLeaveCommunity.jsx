// src/shared/hooks/useLeaveCommunity.js
import { useState } from "react";
import toast from "react-hot-toast";
import { leaveCommunity as leaveCommunityRequest } from "../../services/api";

export const useLeaveCommunity = () => {
  const [isLoading, setIsLoading] = useState(false);

  const leaveCommunity = async (id) => {
    setIsLoading(true);
    try {
      const result = await leaveCommunityRequest(id);
      if (result.success) {
        toast.success(result.message || "Saliste de la comunidad");
        return true;
      } else {
        toast.error(result.message || "Error al salir de la comunidad");
        return false;
      }
    } catch (err) {
      console.error("leaveCommunity error:", err);
      toast.error(err.message || "Error de red");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { leaveCommunity, isLoading };
};
