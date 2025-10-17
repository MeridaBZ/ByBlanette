import React from "react";

const About = () => {
  return (
    <section id="sobre-nosotros">
      <div className="container">
        {/* Columna de imagen */}
        <div className="columna imagen">
          <img
            src="/images/nosotros.jpg"
            alt="Blanette pastelería artesanal"
          />
        </div>

        {/* Columna de texto */}
        <div className="columna texto">
          <h2>Sobre Nosotros</h2>
          <p>
            En Blanette, nuestra misión es crear postres artesanales que no solo
            endulzan, sino que transforman cada momento en una experiencia única.
            Combinamos técnicas tradicionales de repostería con un toque moderno,
            utilizando solo los mejores ingredientes para ofrecerte productos
            excepcionales.
          </p>
          <p>
            Desde nuestra fundación, nos hemos dedicado a crear una pastelería de
            calidad, donde cada bocado refleja nuestro amor y pasión por el arte de
            la repostería. Blanette es más que una pastelería, es una experiencia
            que queremos compartir con vos en cada uno de nuestros productos.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
