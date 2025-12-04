import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

const CartPage = () => {
  const {
    carrito,
    actualizarCantidad,
    eliminarProducto,
    total,
    descuentoActivo,
    setDescuentoActivo,
  } = useContext(CartContext);
  const [codigo, setCodigo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const aplicarDescuento = () => {
    if (codigo.trim().toUpperCase() === "BLANETTE10") {
      setDescuentoActivo(true);
      setMensaje("Cupón aplicado: 10% OFF");
    } else {
      setDescuentoActivo(false);
      setMensaje("Cupón inválido");
    }
  };

  const totalConDescuento = descuentoActivo ? total * 0.9 : total;

  return (
    <main>
      <section className="video">
        <video autoPlay muted loop>
          <source src="/videos/carrito.mp4" type="video/mp4" />
        </video>
        <div className="video-content">
          <h1>Tu Carrito de Compras</h1>
          <p>OBTÉN UN CUPÓN DEL 10% DE DESCUENTO: BLANETTE10</p>
        </div>
      </section>

      <div className="cart-main-content">
        <section className="cart-container">
          {carrito.length === 0 ? (
            <p className="empty-cart">Tu carrito está vacío.</p>
          ) : (
            carrito.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.image || item.img}
                  alt={item.title}
                  className="cart-item-img"
                />
                <div className="product-name">{item.title}</div>
                <div className="quantity-controls">
                  <button onClick={() => actualizarCantidad(item.id, -1)}>
                    -
                  </button>
                  <span>{item.cantidad}</span>
                  <button onClick={() => actualizarCantidad(item.id, 1)}>
                    +
                  </button>
                </div>
                <button
                  onClick={() => eliminarProducto(item.id)}
                  className="cart-remove"
                >
                  <i className="fa-solid fa-trash-can"></i>
                </button>
                <div className="subtotal">
                  ${(item.price * item.cantidad).toFixed(2)}
                </div>
              </div>
            ))
          )}
        </section>

        <aside className="cart-summary">
          <div className="discount-section">
            <label>Código de descuento:</label>
            <input
              type="text"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              placeholder="Ingresá tu cupón"
            />
            <button onClick={aplicarDescuento}>Aplicar</button>
            <p className="discount-message">{mensaje}</p>
          </div>

          <h2>Total: ${totalConDescuento.toFixed(2)}</h2>
          <button className="checkout-btn" disabled={carrito.length === 0}>
            Finalizar compra
          </button>
        </aside>
      </div>
    </main>
  );
};

export default CartPage;