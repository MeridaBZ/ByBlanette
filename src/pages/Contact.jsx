import React, { useState } from "react";

const Contact = () => {
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setMensaje("¡Gracias por tu mensaje!");
        form.reset();
        setTimeout(() => setMensaje(""), 5000);
      } else {
        setMensaje("Hubo un error. Intentalo más tarde");
      }
    } catch (error) {
      setMensaje("Error de red. Intentalo más tarde");
    }
  };

  return (
    <main className="contactoPage">
      <section className="contacto">
        <div className="contenedor-contacto">
          {/* Columna Mapa */}
          <div className="mapa">
            <h2>Ubicación</h2>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13135.423083918949!2d-58.7167358!3d-34.5438491!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bca46a2be70db7%3A0xe0cc2b5e9cce5c0b!2sSan%20Miguel%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1684356789012!5m2!1ses!2sar"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: "20px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Blanette"
            ></iframe>
          </div>

          {/* Formulario */}
          <form
            className="formulario"
            action="https://formspree.io/f/xkgrkdkk"
            method="POST"
            onSubmit={handleSubmit}
          >
            <h2>Dejanos tu mensaje</h2>
            <input type="text" name="nombre" placeholder="Nombre" required />
            <input type="email" name="email" placeholder="Email" required />
            <textarea
              name="mensaje"
              placeholder="Escribe tu mensaje..."
              rows="4"
              required
            ></textarea>
            <button type="submit">Enviar</button>
            <div
              className="mensaje-envio"
              style={{
                display: mensaje ? "block" : "none",
                marginTop: "10px",
                color: mensaje.includes("Gracias") ? "green" : "red",
                fontWeight: "bold",
              }}
            >
              {mensaje}
            </div>
          </form>
        </div>

        {/* Info contacto */}
        <div className="info">
          <div className="item">
            <i className="fa-solid fa-envelope"></i>
            <h3>Email</h3>
            <p>info@byblanette.com</p>
          </div>
          <div className="item">
            <i className="fa-solid fa-phone"></i>
            <h3>Teléfono</h3>
            <p>+5491123345667</p>
          </div>
          <div className="item">
            <i className="fa-solid fa-location-dot"></i>
            <h3>Ubicación</h3>
            <p>San Miguel, Buenos Aires</p>
          </div>
        </div>
      </section>

      {/* Cart Sidebar */}
      <div id="cart-sidebar" className="cart-sidebar">
        <div className="cart-header">
          <h2>Tu carrito</h2>
          <button id="close-cart" className="close-cart">
            &times;
          </button>
        </div>
        <div className="cart-items">
          <p className="empty-cart">Tu carrito está vacío.</p>
        </div>
        <div className="cart-footer">
          <div className="cart-total">
            <span>Total:</span>
            <span id="cart-total-price">$0.00</span>
          </div>
          <button className="checkout-btn" disabled>
            Finalizar compra
          </button>
        </div>
      </div>
    </main>
  );
};

export default Contact;
