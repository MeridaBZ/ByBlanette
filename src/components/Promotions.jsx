import React, { useEffect, useState } from "react";
import CardProduct from "./CardProduct";

const Promotions = () => {
  const [promos, setPromos] = useState([]);

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.Productos) {
          const promosFiltradas = data.Productos.filter(
            (p) => p.discount && p.originalPrice
          ).slice(0, 4);
          setPromos(promosFiltradas);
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
      <h1>Promociones</h1>
      <div className="cardProduct promos-container">
        {promos.length === 0 && <p>Cargando promociones...</p>}
        {promos.map((producto) => (
          <CardProduct
            key={producto.id}
            producto={producto}
            onAgregar={agregarAlCarrito}
          />
        ))}
      </div>
    </section>
  );
};

export default Promotions;
