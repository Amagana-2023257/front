// src/shared/hooks/useDeleteUser.js
import { useState } from "react";
import toast from "react-hot-toast";
import { deleteUser as deleteUserRequest } from "../../services/api";

export const useDeleteUser = () => {
  const [isLoading, setIsLoading] = useState(false);

  const deleteUser = async (id) => {
    setIsLoading(true);
    try {
      const result = await deleteUserRequest(id);
      if (result.success) {
        toast.success(result.message || "Usuario eliminado");
        return true;
      } else {
        toast.error(result.message || "Error al eliminar usuario");
        return false;
      }
    } catch (err) {
      console.error("deleteUser error:", err);
      toast.error(err.message || "Error de red");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { deleteUser, isLoading };
};
