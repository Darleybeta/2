import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Css/Formuregis.css";

export default function Register() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    tipo: "Usuario",
    especialidad: "",
    password: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(
        "http://localhost/servibarrio_api/auth.php?action=register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
    name: form.nombre,
    email: form.correo,
    telefono: form.telefono,
    tipo: form.tipo,
    especialidad: form.tipo === "Tecnico" ? form.especialidad : "",
    password: form.password
  })
,
        }
      );

      const data = await res.json();

      if (data.success) {
        navigate("/"); // volver al login
      } else {
        setError(data.message || "Error al registrar");
      }
    } catch (err) {
      setError("Error al conectar con el servidor");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="title">Crear cuenta</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              name="nombre"
              required
              value={form.nombre}
              onChange={handleChange}
            />
            <label>Nombre</label>
          </div>

          <div className="input-group">
            <input
              type="email"
              name="correo"
              required
              value={form.correo}
              onChange={handleChange}
            />
            <label>Correo electrónico</label>
          </div>

          <div className="input-group">
            <input
              type="tel"
              name="telefono"
              required
              value={form.telefono}
              onChange={handleChange}
            />
            <label>Teléfono</label>
          </div>

          <div className="input-group">
            <select
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
              className="select-input"
            >
              <option value="Usuario">Usuario</option>
              <option value="Tecnico">Técnico</option>
            </select>
            <label>Tipo de usuario</label>
          </div>

          {form.tipo === "Tecnico" && (
            <div className="input-group">
              <input
                type="text"
                name="especialidad"
                required
                value={form.especialidad}
                onChange={handleChange}
              />
              <label>Especialidad</label>
            </div>
          )}

          <div className="input-group">
            <input
              type="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
            />
            <label>Contraseña</label>
          </div>

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button className="btn-register" type="submit">
            Registrarme
          </button>
        </form>

        <p className="login-link">
          ¿Ya tienes cuenta? <Link to="/">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}
