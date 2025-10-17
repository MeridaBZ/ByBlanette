import React from "react";
import TestimonioCard from "./TestimonioCard";

const Testimonios = () => {
  const reviews = [
    {
      texto: "Los mejores postres que he probado. ¡Totalmente recomendados!",
      autor: "Juana M.",
    },
    {
      texto: "Excelente atención y productos de calidad. ¡Volveré seguro!",
      autor: "Ana P.",
    },
    {
      texto: "El sabor es increíble y la presentación impecable.",
      autor: "Martín G.",
    },
  ];

  return (
    <section className="review">
      <h1>Reseñas de Nuestros Clientes</h1>
      <div className="cards">
        {reviews.map((review, index) => (
          <TestimonioCard
            key={index}
            texto={review.texto}
            autor={review.autor}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonios;
