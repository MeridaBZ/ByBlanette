import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import AdminForm from "./AdminForm";

const PRODUCTS_URL = "https://68e85519f2707e6128ca827b.mockapi.io/products";
const RECIPES_URL = "https://68e85519f2707e6128ca827b.mockapi.io/recipes";

const AdminItemEdit = () => {
  const { id } = useParams();
  const [search] = useSearchParams();

  const type = search.get("type");
  const [data, setData] = useState(null);

  const fetchItem = async () => {
    const url = type === "product" ? PRODUCTS_URL : RECIPES_URL;
    const res = await fetch(`${url}/${id}`);
    setData(await res.json());
  };

  useEffect(() => {
    fetchItem();
  }, [id]);

  if (!data) return <p>Cargando...</p>;

  return (
    <AdminForm
      editing
      initialData={data}
      forceType={type}
    />
  );
};

export default AdminItemEdit;
