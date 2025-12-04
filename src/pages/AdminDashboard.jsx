import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const PRODUCTS_URL = "https://68e85519f2707e6128ca827b.mockapi.io/products";
const RECIPES_URL = "https://68e85519f2707e6128ca827b.mockapi.io/recipes";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);

      const [pRes, rRes] = await Promise.all([
        fetch(PRODUCTS_URL),
        fetch(RECIPES_URL),
      ]);

      if (!pRes.ok || !rRes.ok) throw new Error("Error en la API");

      setProducts(await pRes.json());
      setRecipes(await rRes.json());
    } catch (err) {
      setError("No se pudo cargar la información.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteItem = async (id, type) => {
    const url = type === "product" ? PRODUCTS_URL : RECIPES_URL;

    if (!window.confirm("¿Eliminar este ítem?")) return;

    try {
      await fetch(`${url}/${id}`, { method: "DELETE" });
      toast.success("Ítem eliminado correctamente");
      fetchData();
    } catch {
      toast.error("No se pudo eliminar. Intenta más tarde.");
    }
  };

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="admin-container">
      <h1>Panel de Administración</h1>

      <Link to="/admin/create" className="admin-btn">
        ➕ Agregar Ítem
      </Link>

      <h2>Productos</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Imagen</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.title}</td>
              <td>${p.price}</td>
              <td>
                <img src={p.image} width="60" />
              </td>
              <td>
                <Link
                  to={`/admin/edit/${p.id}?type=product`}
                  className="edit-btn"
                >
                  ✏️
                </Link>
                <button
                  className="delete-btn"
                  onClick={() => deleteItem(p.id, "product")}
                >
                  🗑
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Recetarios</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Precio</th>
            <th>Imagen</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {recipes.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.title}</td>
              <td>${r.price}</td>
              <td>
                <img src={r.image} width="60" />
              </td>
              <td>
                <Link
                  to={`/admin/edit/${r.id}?type=recipe`}
                  className="edit-btn"
                >
                  ✏️
                </Link>
                <button
                  className="delete-btn"
                  onClick={() => deleteItem(r.id, "recipe")}
                >
                  🗑
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
