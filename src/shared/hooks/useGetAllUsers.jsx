// src/shared/hooks/useGetAllUsers.js
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getAllUsers as getAllUsersRequest } from "../../services/api";

export const useGetAllUsers = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getAllUsersRequest();
      if (result.success) {
        setUsers(result.users);
      } else {
        setError(result.message);
        toast.error(result.message || "Error al obtener usuarios");
      }
    } catch (err) {
      console.error("getAllUsers error:", err);
      setError(err.message);
      toast.error(err.message || "Error de red");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { users, isLoading, error, refetch: fetchUsers };
};
