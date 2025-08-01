// src/shared/hooks/useGetCommunityById.js
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getCommunityById as getCommunityByIdRequest } from "../../services/api";

export const useGetCommunityById = (id) => {
  const [community, setCommunity] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCommunity = async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await getCommunityByIdRequest(id);
      if (result.success) {
        setCommunity(result.community);
      } else {
        setError(result.message);
        toast.error(result.message || "Error al obtener comunidad");
      }
    } catch (err) {
      console.error("getCommunityById error:", err);
      setError(err.message);
      toast.error(err.message || "Error de red");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunity();
  }, [id]);

  return { community, isLoading, error, refetch: fetchCommunity };
};
