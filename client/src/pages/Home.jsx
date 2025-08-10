import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import api from "../api/index";
import Card from "../components/Card";
import Search from "../components/Search";
import Sort from "../components/Sort";
import { useDebounce } from "@uidotdev/usehooks";
import Loader from "../components/Loader";
import Error from "../components/Error";

const Home = () => {
  // state'i sıralama
  const [searchTerm, setSearchTerm] = useState("");
  const debounceTerm = useDebounce(searchTerm, 500); //  bir fonksiyonun çok sık tetiklenmesini engellemek için
  const [order, setOrder] = useState(null);
  // apiye gönderilecek parametreleri belirle
  const params = {
    order,
    search: debounceTerm,
  };
  //api'den  tarif verileri al
  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["recipes", order, debounceTerm],
    queryFn: () =>
      api.get("/api/v1/recipes", { params }).then((res) => res.data.recipes),
  });

  console.log("aratılan kelime state i", searchTerm);
  return (
    <main className="overflow-y-auto">
      <Search setSearchTerm={setSearchTerm} />
      <section>
        {isLoading ? (
          <Loader />
        ) : error ? (
          <Error info={error.message} refetch={refetch} />
        ) : (
          <>
            <div className="flex justify-between items-center">
              <h1 className="text-3xl my-5">{data.length} tarif bulundu</h1>
              <Sort setOrder={setOrder} />
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {data.map((i) => (
                <Card key={i.id} recipe={i} />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
};

export default Home;
