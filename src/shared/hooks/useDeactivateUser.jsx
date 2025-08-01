// src/shared/hooks/useDeactivateUser.js
import { useState } from "react";
import toast from "react-hot-toast";
import { deactivateUser as deactivateUserRequest } from "../../services/api";

export const useDeactivateUser = () => {
  const [isLoading, setIsLoading] = useState(false);

  const deactivateUser = async (id) => {
    setIsLoading(true);
    try {
      const result = await deactivateUserRequest(id);
      if (result.success) {
        toast.success(result.message || "Usuario desactivado");
        return true;
      } else {
        toast.error(result.message || "Error al desactivar usuario");
        return false;
      }
    } catch (err) {
      console.error("deactivateUser error:", err);
      toast.error(err.message || "Error de red");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { deactivateUser, isLoading };
};
