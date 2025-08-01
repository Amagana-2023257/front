// src/shared/hooks/useGetAllCommunities.js
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getAllCommunities as getAllCommunitiesRequest } from "../../services/api";

export const useGetAllCommunities = () => {
  const [communities, setCommunities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCommunities = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getAllCommunitiesRequest();
      if (result.success) {
        setCommunities(result.communities);
      } else {
        setError(result.message);
        toast.error(result.message || "Error al obtener comunidades");
      }
    } catch (err) {
      console.error("getAllCommunities error:", err);
      setError(err.message);
      toast.error(err.message || "Error de red");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunities();
  }, []);

  return { communities, isLoading, error, refetch: fetchCommunities };
};
