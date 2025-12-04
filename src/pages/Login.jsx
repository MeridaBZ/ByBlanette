import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Navigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/styles.css";

const Login = () => {
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarPass, setMostrarPass] = useState(false);

  // Si ya está logueado → redirigir
  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Completa todos los campos");
      return;
    }

    const result = login(email, password);

    if (!result.success) {
      toast.error("Credenciales incorrectas");
      return;
    }

    toast.success("Inicio de sesión exitoso");

    setTimeout(() => navigate("/"), 800);
  };

  return (
    <div className="login-container-centered">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Iniciar Sesión</h2>

        {/* EMAIL */}
        <div className="input-group">
          <i className="fa-solid fa-user input-icon"></i>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* PASSWORD */}
        <div className="input-group">
          <i className="fa-solid fa-lock input-icon"></i>
          <input
            type={mostrarPass ? "text" : "password"}
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <i
            className={`fa-solid ${
              mostrarPass ? "fa-eye-slash" : "fa-eye"
            } toggle-pass`}
            onClick={() => setMostrarPass(!mostrarPass)}
          ></i>
        </div>

        <button type="submit" className="login-btn">
          Ingresar
        </button>

        <div className="demo-box">
          <p>
            <b>Usuario:</b> usuario@demo.com / 1234
          </p>
          <p>
            <b>Admin:</b> admin@byblanette.com / admin
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
