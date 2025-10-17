import React from "react";
import { Link } from "react-router-dom";
import logo from "/images/icon.png";
import "../styles/styles.css";

const NotFound = () => {
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        <img src={logo} alt="Blanette Logo" className="notfound-logo" />
        <h1>Oops… Página no encontrada 😢</h1>
        <p>Volvé a la tienda y endulzá tu día con Blanette.</p>
        <Link to="/products" className="btn-return">
          Volver a productos
        </Link>
      </div>
      <video
        className="notfound-video"
        autoPlay
        loop
        muted
        playsInline
        src="/videos/pastry3.mp4"
      />
    </div>
  );
};

export default NotFound;
