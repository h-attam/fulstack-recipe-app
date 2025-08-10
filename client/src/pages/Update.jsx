import React from "react";
import Form from "../components/Form";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import api from "../api/index";
import { toast } from "react-toastify";

const Update = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    data,
    isLoading: isLoadingRecipe,
    error,
  } = useQuery({
    queryKey: ["recipe", id],
    queryFn: () =>
      api.get(`/api/v1/recipes/${id}`).then((res) => res.data.found),
    enabled: !!id,
  });

  const { isLoading: isUpdating, mutate } = useMutation({
    mutationFn: (updatedData) =>
      api.patch(`/api/v1/recipes/${id}`, updatedData),
    onSuccess: () => {
      toast.success("Güncelleme Başarılı");
      navigate(`/tarif/${id}`, { replace: true });
    },
    onError: () => {
      toast.error("Bir şeyler ters gitti");
    },
  });

  if (isLoadingRecipe) return <div>Yükleniyor...</div>;
  if (error) return <div>Hata oluştu: {error.message}</div>;

  return (
    <div>
      <h1 className="text-red-400 text-3xl font-bold">Tarifi Düzenle</h1>
      <Form initialData={data} onSubmit={mutate} isLoading={isUpdating} />
    </div>
  );
};

export default Update;
