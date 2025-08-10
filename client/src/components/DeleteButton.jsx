import React from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { FaTrashAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import api from "../api/index"; // api import et
import { LoaderSm } from "./Loader";

const DeleteButton = ({ productId }) => {
  const navigate = useNavigate();

  const { isLoading, mutate } = useMutation({
    mutationFn: () => api.delete(`/api/v1/recipes/${productId}`),

    onSuccess: () => {
      toast.success("Tarif kaldırıldı");
      navigate("/");
    },

    onError: () => {
      toast.error("İşlem başarısız");
    },
  });

  const handleDelete = () => {
    if (!productId) {
      toast.error("Geçersiz tarif ID");
      return;
    }
    mutate();
  };

  return (
    <div>
      <button
        disabled={isLoading}
        onClick={handleDelete}
        className="btn flex gap-2 items-center bg-red-500 hover:bg-red-600 py-1 min-w-[80px] justify-center"
      >
        {isLoading ? (
          <LoaderSm />
        ) : (
          <>
            <FaTrashAlt />
            Sil
          </>
        )}
      </button>
    </div>
  );
};

export default DeleteButton;
