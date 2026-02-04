import { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "./services/authService";
import "./css/login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);

    try {
      await authService.login(email, password);
      navigate("/dashboardPrincipal");
    } catch (error) {
      setError(error.mensaje || "Credenciales incorrectas");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Iniciar sesión</h2>

        {error && <div className="error-message">{error}</div>}

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={cargando}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={cargando}
        />

        <button type="submit" disabled={cargando}>
          {cargando ? "Cargando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}

export default Login;
