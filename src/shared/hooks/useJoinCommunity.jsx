// src/shared/hooks/useJoinCommunity.js
import { useState } from "react";
import toast from "react-hot-toast";
import { joinCommunity as joinCommunityRequest } from "../../services/api";

export const useJoinCommunity = () => {
  const [isLoading, setIsLoading] = useState(false);

  const joinCommunity = async (id) => {
    setIsLoading(true);
    try {
      const result = await joinCommunityRequest(id);
      if (result.success) {
        toast.success(result.message || "Te uniste a la comunidad");
        return true;
      } else {
        toast.error(result.message || "Error al unirse a la comunidad");
        return false;
      }
    } catch (err) {
      console.error("joinCommunity error:", err);
      toast.error(err.message || "Error de red");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { joinCommunity, isLoading };
};
