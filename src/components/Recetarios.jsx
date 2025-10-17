import React, { useEffect, useState } from "react";
import CardProduct from "./CardProduct";

const Recetarios = () => {
  const [recetarios, setRecetarios] = useState([]);

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.Recetas) {
          // Solo los primeros 4 recetarios
          setRecetarios(data.Recetas.slice(0, 4));
        }
      });
  }, []);

  const agregarAlCarrito = (producto) => {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const existente = carrito.find((p) => p.id === producto.id);
    if (existente) {
      existente.cantidad += 1;
    } else {
      carrito.push({ ...producto, cantidad: 1 });
    }
    localStorage.setItem("carrito", JSON.stringify(carrito));
    alert(`✔ ${producto.title} agregado al carrito`);
  };

  return (
    <section id="productos">
      <h1>RECETARIOS</h1>
      <div className="cardProduct recetarios-container">
        {recetarios.length === 0 && <p>Cargando recetarios...</p>}
        {recetarios.map((recetario) => (
          <CardProduct
            key={recetario.id}
            producto={recetario}
            onAgregar={agregarAlCarrito}
          />
        ))}
      </div>
    </section>
  );
};

export default Recetarios;
