// src/shared/hooks/useUpdateUser.js
import { useState } from "react";
import toast from "react-hot-toast";
import { updateUser as updateUserRequest } from "../../services/api";

export const useUpdateUser = () => {
  const [isLoading, setIsLoading] = useState(false);

  const updateUser = async (id, payload) => {
    setIsLoading(true);
    try {
      const result = await updateUserRequest(id, payload);
      if (result.success) {
        toast.success(result.message || "Usuario actualizado");
        return result.user;
      } else {
        toast.error(result.message || "Error al actualizar usuario");
        return null;
      }
    } catch (err) {
      console.error("updateUser error:", err);
      toast.error(err.message || "Error de red");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { updateUser, isLoading };
};
