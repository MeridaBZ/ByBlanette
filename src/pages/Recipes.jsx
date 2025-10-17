import React, { useEffect, useState } from "react";
import CardProduct from "../components/CardProduct";

const Recipes = () => {
  const [recetarios, setRecetarios] = useState([]);

  useEffect(() => {
    fetch("https://68e85519f2707e6128ca827b.mockapi.io/recipes")
      .then((res) => res.json())
      .then((data) => setRecetarios(data))
      .catch((error) =>
        console.error("Error al cargar recetarios desde MockAPI:", error)
      );
  }, []);

  const handleAgregar = (producto) => {
    console.log("Agregar al carrito:", producto);
  };

  return (
    <main>
      {/* Sección de video */}
      <section className="video">
        <video autoPlay muted loop>
          <source src="/videos/pastry2.mp4" type="video/mp4" />
          Tu navegador no soporta el elemento de video.
        </video>
        <div className="video-content">
          <h1>Recetarios</h1>
          <p>
            Explora nuestras recetas artesanales y aprende a crear deliciosos
            postres como los de Blanette, perfectos para cualquier ocasión.
          </p>
        </div>
      </section>

      {/* Sección de recetarios */}
      <section id="productos">
        <h1>Todos nuestros recetarios</h1>
        <section className="cardProduct recetas-container">
          {recetarios.map((r) => (
            <CardProduct key={r.id} producto={r} onAgregar={handleAgregar} />
          ))}
        </section>
      </section>
    </main>
  );
};

export default Recipes;
