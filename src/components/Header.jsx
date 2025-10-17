import React from "react";

const Header = () => {
  return (
    <section className="video">
      <video autoPlay muted loop>
        <source src="/videos/pasteleria.mp4" type="video/mp4" />
        Tu navegador no soporta el elemento de video.
      </video>

      <div className="video-content">
        <h1>Endulza tus momentos con Blanette</h1>
        <p>Pastelería artesanal de calidad</p>
      </div>
    </section>
  );
};

export default Header;
