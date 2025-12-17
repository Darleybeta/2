import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Css/Formuini.css";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(
        "http://localhost/servibarrio_api/auth.php?action=login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: correo,
            password: password,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        // Guardar usuario en localStorage
        localStorage.setItem("user", JSON.stringify(data.user));

        // Normalizar el rol/tipo para comparación
        const tipo = data.user.tipo
          ?.toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");

        console.log("Usuario logueado:", data.user);
        console.log("Tipo detectado:", tipo);

        // Redireccionar según el rol
        // IMPORTANTE: "cliente" también debe ir a /servicios
        if (tipo === "usuario" || tipo === "cliente") {
          navigate("/servicios");
        } else if (tipo === "admin") {
          navigate("/admin");
        } else if (tipo === "tecnico") {
          navigate("/tecnicos");
        } else {
          setError("Rol de usuario no reconocido");
        }
      } else {
        setError(data.message || "Credenciales incorrectas");
      }
    } catch (err) {
      console.error("Error:", err);
      setError("Error al conectar con el servidor");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="title">Bienvenido</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="email"
              required
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
            <label>Correo electrónico</label>
          </div>

          <div className="input-group">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label>Contraseña</label>
          </div>

          {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

          <button className="btn-login" type="submit">
            Iniciar sesión
          </button>
        </form>

        <p className="register-link">
          ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
}