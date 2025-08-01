// src/shared/hooks/useGetAllPosts.js
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getAllPosts as getAllPostsRequest } from "../../services/api";

export const useGetAllPosts = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getAllPostsRequest();
      if (result.success) {
        setPosts(result.posts);
      } else {
        setError(result.message);
        toast.error(result.message || "Error al obtener publicaciones");
      }
    } catch (err) {
      console.error("getAllPosts error:", err);
      setError(err.message);
      toast.error(err.message || "Error de red");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return { posts, isLoading, error, refetch: fetchPosts };
};
