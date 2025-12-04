import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const getCartKey = () => {
    if (!user) return "carrito_guest";
    return `carrito_${user.email}`;
  };

  // CARGAR CARRITO SEGÚN EL USUARIO
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    const key = getCartKey();
    const stored = JSON.parse(localStorage.getItem(key)) || [];
    setCarrito(stored);
  }, [user]);

  // GUARDAR CARRITO SEGÚN EL USUARIO
  useEffect(() => {
    const key = getCartKey();
    localStorage.setItem(key, JSON.stringify(carrito));
  }, [carrito, user]);

  const agregarProducto = (producto) => {
    setCarrito((prev) => {
      const existente = prev.find((p) => p.id === producto.id);
      if (existente) {
        return prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const eliminarProducto = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  };

  const actualizarCantidad = (id, delta) => {
    setCarrito((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad + delta } : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const total = carrito.reduce((acc, item) => acc + item.price * item.cantidad, 0);

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarProducto,
        eliminarProducto,
        actualizarCantidad,
        vaciarCarrito,
        total
      }}
    >
      {children}
    </CartContext.Provider>
  );
};