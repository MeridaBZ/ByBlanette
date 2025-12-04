import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

const CardProduct = ({ producto, onAgregar }) => {
  const handleClick = () => {
    onAgregar(producto);
    toast.success("Producto agregado al carrito 🛒");
  };

  const { carrito } = useContext(CartContext);

  const formatoPrecio = (precio) =>
    precio.toLocaleString("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 2,
    });

  // Revisamos si el producto ya está en el carrito
  const agregado = carrito.some((item) => item.id === producto.id);

  return (
    <Link to={`/products/${producto.id}`} className="card-link">
      <article className="products" data-id={producto.id}>
        <div className="imgBox">
          <img
            src={producto.image}
            alt={producto.title}
            className="itemOferta"
          />
        </div>
        <div className="DatosBox">
          <h4>{producto.title}</h4>
          {producto.discount && producto.originalPrice && (
            <div className="descard">
              <small>{formatoPrecio(producto.originalPrice)}</small>
              <h4>{producto.discount}%</h4>
            </div>
          )}
          <h2 className="price">{formatoPrecio(producto.price)}</h2>
          <button
            className="comprar"
            onClick={(e) => {
              e.preventDefault();
              if (!agregado) {
                onAgregar(producto);
                toast.success("Producto agregado al carrito 🛒");
              }
            }}
          >
            {agregado ? "EN CARRITO" : "COMPRAR"}
          </button>
        </div>
      </article>
    </Link>
  );
};

export default CardProduct;
