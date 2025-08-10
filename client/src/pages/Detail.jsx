import React from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../api/index";
import { IoMdArrowRoundBack } from "react-icons/io";
import Loader from "../components/Loader";
import Error from "../components/Error";
import { FaClock } from "react-icons/fa";
import { PiForkKnifeFill } from "react-icons/pi";
import DeleteButton from "../components/DeleteButton";
import { MdModeEdit } from "react-icons/md";

const Detail = () => {
  const { id } = useParams();
  console.log("Detail ID:", id);

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["recipe", id], // id'yi key'e ekledik
    queryFn: async () => {
      try {
        const res = await api.get(`/api/v1/recipes/${id}`);
        return res.data.found;
      } catch (err) {
        console.error("API isteği sırasında hata:", err);
        throw new Error(err.response?.data?.message || "API isteği başarısız");
      }
    },
  });

  if (isLoading) return <Loader />;
  if (error) return <Error info={error.message} refetch={refetch} />;

  if (!data) {
    return <p>Veri bulunamadı</p>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-10">
        <Link
          to={-1}
          className="btn bg-gray-400 hover:bg-gray-500 flex items-center gap-2 py-1"
        >
          <IoMdArrowRoundBack />
          Geri
        </Link>

        <div className="flex items-center gap-2">
          <Link
            className="btn flex gap-2 items-center bg-blue-500 hover:bg-blue-600 py-1 min-w-[80px] justify-center"
            to={`/düzenle/${data?.id}`}
          >
            <MdModeEdit />
            Düzenle
          </Link>
          <DeleteButton productId={data.id} />
        </div>
      </div>

      <h1 className="text-3xl title">{data.recipeName}</h1>
      <div className="flex gap-4 my-5">
        <span className="badge">
          <PiForkKnifeFill />
          {data.category}
        </span>
        <span className="badge">
          <FaClock />
          {data.recipeTime} dk.
        </span>
      </div>

      <img
        className="rounded-lg max-h-[350px] w-full object-cover"
        src={data.image}
        alt={data.recipeName}
      />

      <div className="my-5">
        <h2 className="title">Malzemeler</h2>
        <ul>
          {data.ingredients?.map((i, idx) => (
            <li key={idx} className="font-semibold text-lg">
              {i}
            </li>
          ))}
        </ul>
      </div>

      <div className="my-5">
        <h2 className="title">Tarif</h2>
        <ol className="list-disc ps-4">
          {data.instructions?.map((i, idx) => (
            <li key={idx} className="font-semibold text-lg">
              {i}
            </li>
          ))}
        </ol>
      </div>

      {data.servingSuggestion && (
        <div className="my-5">
          <h2 className="title">Sunum Önerisi</h2>
          <p className="text-lg font-semibold">{data.servingSuggestion}</p>
        </div>
      )}
    </div>
  );
};

export default Detail;
