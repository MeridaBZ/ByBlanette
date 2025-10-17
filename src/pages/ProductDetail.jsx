import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { carrito, agregarProducto } = useContext(CartContext);

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar productos");
        return res.json();
      })
      .then((data) => {
        const allItems = [...(data.Productos || []), ...(data.Recetas || [])];
        const prod = allItems.find((p) => p.id === parseInt(id));
        if (!prod) throw new Error("Producto no encontrado");
        setProducto(prod);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Cargando producto…</p>;
  if (error)
    return <p>❌ Error al cargar el producto. Intenta nuevamente más tarde.</p>;

  // Revisamos si el producto ya está en el carrito
  const agregado = carrito.some((item) => item.id === producto.id);

  return (
    <div className="product-detail">
      <img src={producto.image} alt={producto.title} className="product-img" />
      <div className="product-info">
        <h2>{producto.title}</h2>
        <p>{producto.description}</p>
        <p>
          <strong>Precio:</strong> ${producto.price}
        </p>
        <button onClick={() => agregarProducto(producto)} disabled={agregado}>
          {agregado ? "EN CARRITO" : "COMPRAR"}
        </button>
        <Link to="/products" style={{ marginLeft: "10px" }}>
          Volver a productos
        </Link>
      </div>
    </div>
  );
};

export default ProductDetail;
