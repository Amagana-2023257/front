// src/shared/hooks/useGetThreadsByCommunity.js
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getThreadsByCommunity as getThreadsByCommunityRequest } from "../../services/api";

export const useGetThreadsByCommunity = (communityId) => {
  const [threads, setThreads] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchThreads = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getThreadsByCommunityRequest(communityId);
      if (result.success) {
        setThreads(result.threads);
      } else {
        setError(result.message);
        toast.error(result.message || "Error al obtener hilos");
      }
    } catch (err) {
      console.error("getThreadsByCommunity error:", err);
      setError(err.message);
      toast.error(err.message || "Error de red");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (communityId) fetchThreads();
  }, [communityId]);

  return { threads, isLoading, error, refetch: fetchThreads };
};
