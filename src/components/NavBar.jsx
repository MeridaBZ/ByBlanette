import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { CartSidebar } from "./CartSidebar";
import "../styles/styles.css";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarAbierto, setSidebarAbierto] = useState(false);
  const { carrito } = useContext(CartContext);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <>
      <header>
        <nav className="navbar">
          {/* LOGO */}
          <Link to="/" className="logo">
            <img
              src="/images/icon.png"
              alt="By Blanette"
              className="logo-img"
            />
          </Link>

          {/* MENÚ HAMBURGUESA */}
          <div className="menu-toggle" onClick={toggleMenu}>
            <i className="fas fa-bars"></i>
          </div>

          {/* ENLACES DE NAVEGACIÓN */}
          <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
            <li>
              <Link to="/">Inicio</Link>
            </li>
            <li>
              <a href="#sobre-nosotros">Sobre Nosotros</a>
            </li>
            <li>
              <Link to="/products">Productos</Link>
            </li>
            <li>
              <Link to="/recipes">Recetarios</Link>
            </li>
            <li>
              <Link to="/contact">Contacto</Link>
            </li>

            {/* BOTÓN CARRITO */}
            <li>
              <button
                className="cart-link"
                aria-label="Abrir carrito"
                onClick={() => setSidebarAbierto(true)}
              >
                <i className="fa-solid fa-cart-shopping"></i>
                {totalItems > 0 && (
                  <span className="cart-count">{totalItems}</span>
                )}
              </button>
            </li>
          </ul>
        </nav>
      </header>

      {/* SIDEBAR DEL CARRITO */}
      <CartSidebar
        abierto={sidebarAbierto}
        onClose={() => setSidebarAbierto(false)}
      />
    </>
  );
};

export default NavBar;
