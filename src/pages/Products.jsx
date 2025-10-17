import React, { useEffect, useState, useContext } from "react";
import CardProduct from "../components/CardProduct";
import { CartContext } from "../context/CartContext";

const Products = () => {
  const [productos, setProductos] = useState([]);
  const { agregarProducto } = useContext(CartContext);

  useEffect(() => {
    fetch("https://68e85519f2707e6128ca827b.mockapi.io/products")
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((error) =>
        console.error("Error al cargar productos desde MockAPI:", error)
      );
  }, []);

  return (
    <main>
      {/* Sección de video */}
      <section className="video">
        <video autoPlay muted loop>
          <source src="/videos/pastry.mp4" type="video/mp4" />
          Tu navegador no soporta el elemento de video.
        </video>
        <div className="video-content">
          <h1>Nuestros productos</h1>
          <p>
            Descubre nuestra selección de productos artesanales: tortas,
            cupcakes y más, elaborados con los mejores ingredientes para
            endulzar tus momentos.
          </p>
        </div>
      </section>

      {/* Sección de productos */}
      <section id="productos">
        <h1>Todos nuestros productos</h1>
        <div className="cardProduct products-container">
          {productos.length === 0 && <p>Cargando productos...</p>}
          {productos.map((producto) => (
            <CardProduct
              key={producto.id}
              producto={producto}
              onAgregar={agregarProducto}
            />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Products;
