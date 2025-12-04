import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

const PRODUCTS_URL = "https://68e85519f2707e6128ca827b.mockapi.io/products";
const RECIPES_URL = "https://68e85519f2707e6128ca827b.mockapi.io/recipes";

const AdminForm = ({ editing = false, initialData, forceType }) => {
  const navigate = useNavigate();
  const [search] = useSearchParams();

  const [title, setTitle] = useState(initialData?.title || "");
  const [price, setPrice] = useState(initialData?.price || "");
  const [image, setImage] = useState(initialData?.image || "");
  const [description, setDescription] = useState(
    initialData?.description || ""
  );

  const [type, setType] = useState(
    forceType || search.get("type") || "product"
  );
  const [error, setError] = useState("");

 const handleSubmit = async (e) => {
    e.preventDefault();

    if (title.trim() === "") return toast.error("El nombre es obligatorio");
    if (price <= 0) return toast.error("El precio debe ser mayor a 0");
    if (description.length < 10) return toast.error("La descripción debe tener mínimo 10 caracteres");

    const url = type === "product" ? PRODUCTS_URL : RECIPES_URL;
    const method = editing ? "PUT" : "POST";
    const endpoint = editing ? `${url}/${initialData.id}` : url;

    const body = { title, price, image, description };

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Error en servidor");

      toast.success(editing ? "Cambios guardados correctamente" : "Producto creado con éxito");
      navigate("/admin");
    } catch {
      toast.error("No se pudo guardar. Intenta más tarde.");
    }
  };

  return (
    <div className="admin-form-container">
      <h1>{editing ? "Editar Ítem" : "Crear Ítem"}</h1>

      <form onSubmit={handleSubmit} className="admin-form">
        <input
          type="text"
          placeholder="Nombre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Precio"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="URL de imagen"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />

        <textarea
          placeholder="Descripción (mínimo 10 caracteres)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="4"
          required
        ></textarea>

        {!editing && (
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="product">Producto</option>
            <option value="recipe">Recetario</option>
          </select>
        )}

        <button type="submit">{editing ? "Guardar cambios" : "Crear"}</button>
      </form>
    </div>
  );
};

export default AdminForm;
