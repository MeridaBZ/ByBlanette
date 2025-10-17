import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "../styles/styles.css";

export const CartSidebar = ({ abierto, onClose }) => {
  const { carrito, eliminarProducto, total } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className={`cart-sidebar ${abierto ? "active" : ""}`}>
      <div className="cart-header">
        <h2>Tu carrito</h2>
        <button onClick={onClose} className="close-cart">
          &times;
        </button>
      </div>
      <div className="cart-items">
        {carrito.length === 0 ? (
          <p className="empty-cart">Tu carrito está vacío.</p>
        ) : (
          carrito.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />
              <div className="cart-item-info">
                <h4>{item.title}</h4>
                <p>
                  ${item.price.toFixed(2)} x {item.cantidad}
                </p>
              </div>
              <button
                className="cart-remove"
                onClick={() => eliminarProducto(item.id)}
              >
                <i className="fa-solid fa-trash"></i>
              </button>
            </div>
          ))
        )}
      </div>
      <div className="cart-footer">
        <div className="cart-total">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button
          className="checkout-btn"
          disabled={carrito.length === 0}
          onClick={() => navigate("/cartdetail")}
        >
          Finalizar compra
        </button>
      </div>
    </div>
  );
};
