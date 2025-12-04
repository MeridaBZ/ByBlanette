import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { CartSidebar } from "./CartSidebar";
import { AuthContext } from "../context/AuthContext";
import "../styles/styles.css";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarAbierto, setSidebarAbierto] = useState(false);

  const { carrito } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <>
      <header>
        <nav className="navbar">

          <Link to="/" className="logo">
            <img src="/images/icon.png" alt="By Blanette" className="logo-img" />
          </Link>

          <div className="menu-toggle" onClick={toggleMenu}>
            <i className="fas fa-bars"></i>
          </div>

          <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
            <li><Link to="/">Inicio</Link></li>
            <li><a href="#sobre-nosotros">Sobre Nosotros</a></li>
            <li><Link to="/products">Productos</Link></li>
            <li><Link to="/recipes">Recetarios</Link></li>
            <li><Link to="/contact">Contacto</Link></li>

            {!user && (
              <li>
                <Link to="/login" className="login-btn">
                  <i className="fa-solid fa-user"></i>
                </Link>
              </li>
            )}

            {user && user.role === "admin" && (
              <li>
                <Link to="/admin" className="admin-btn-nav">
                  <i className="fa-solid fa-user-gear"></i>
                </Link>
              </li>
            )}

            {user && (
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
            )}

            {user && (
              <li>
                <button className="logout-btn" onClick={logout}>
                  <i className="fa-solid fa-right-from-bracket"></i>
                </button>
              </li>
            )}
          </ul>
        </nav>
      </header>

      <CartSidebar 
        abierto={sidebarAbierto} 
        onClose={() => setSidebarAbierto(false)} 
      />
    </>
  );
};

export default NavBar;
