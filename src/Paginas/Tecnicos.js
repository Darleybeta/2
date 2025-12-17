import React, { useState, useEffect } from "react";
import Encabezado from "../Componentes/Encabezado";
import "../Css/Tecnicos.css";

const API_URL = "http://localhost:3001";

export default function Tecnicos() {
  const [solicitudes, setSolicitudes] = useState([]);
  const [estadisticas, setEstadisticas] = useState(null);
  const [filtroEstado, setFiltroEstado] = useState("");
  const [loading, setLoading] = useState(true);
  const [tecnicoId, setTecnicoId] = useState(null);

  useEffect(() => {
    // Obtener ID del técnico desde localStorage
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.id) {
      setTecnicoId(user.id);
      cargarDatos(user.id);
    }
  }, [filtroEstado]);

  const cargarDatos = async (id) => {
    setLoading(true);
    try {
      // Cargar estadísticas
      const resStats = await fetch(`${API_URL}/api/tecnico/estadisticas/${id}`);
      const dataStats = await resStats.json();
      setEstadisticas(dataStats);

      // Cargar servicios
      const urlServicios = filtroEstado
        ? `${API_URL}/api/tecnico/servicios/${id}?estado=${filtroEstado}`
        : `${API_URL}/api/tecnico/servicios/${id}`;

      const resServicios = await fetch(urlServicios);
      const dataServicios = await resServicios.json();
      setSolicitudes(dataServicios);
    } catch (error) {
      console.error("Error al cargar datos:", error);
      alert("Error al cargar datos");
    } finally {
      setLoading(false);
    }
  };

  const iniciarServicio = async (servicioId) => {
    if (!window.confirm("¿Iniciar este servicio?")) return;

    try {
      const response = await fetch(`${API_URL}/api/tecnico/iniciar/${servicioId}`, {
        method: "PUT",
      });

      const data = await response.json();

      if (data.success) {
        alert("✅ Servicio iniciado");
        cargarDatos(tecnicoId);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error al iniciar servicio");
    }
  };

  const completarServicio = async (servicioId) => {
    const comentario = prompt("Agrega un comentario sobre el trabajo realizado:");
    if (comentario === null) return; // Canceló

    try {
      const response = await fetch(`${API_URL}/api/tecnico/completar/${servicioId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comentario_tecnico: comentario }),
      });

      const data = await response.json();

      if (data.success) {
        alert("✅ ¡Servicio completado exitosamente!");
        cargarDatos(tecnicoId);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error al completar servicio");
    }
  };

  const getEstadoColor = (estado) => {
    const colores = {
      asignado: "#0066CC",
      en_proceso: "#9B59B6",
      completado: "#27AE60",
    };
    return colores[estado] || "#666";
  };

  if (loading) {
    return (
      <div>
        <Encabezado />
        <div className="tecnicos-container">
          <p style={{ textAlign: "center", padding: "50px", color: "#999" }}>
            Cargando...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Encabezado />

      <div className="tecnicos-container">
        {/* Estadísticas */}
        {estadisticas && (
          <div className="estadisticas-tecnico">
            <div className="stat-box">
              <div className="stat-numero">{estadisticas.total_asignados}</div>
              <div className="stat-texto">Total Asignados</div>
            </div>
            <div className="stat-box">
              <div className="stat-numero">{estadisticas.pendientes}</div>
              <div className="stat-texto">Por Iniciar</div>
            </div>
            <div className="stat-box">
              <div className="stat-numero">{estadisticas.en_proceso}</div>
              <div className="stat-texto">En Proceso</div>
            </div>
            <div className="stat-box">
              <div className="stat-numero">{estadisticas.completados}</div>
              <div className="stat-texto">Completados</div>
            </div>
          </div>
        )}

        {/* Filtros */}
        <div className="filtros-tecnico">
          <h2>Mis Servicios Asignados</h2>
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="filtro-estado"
          >
            <option value="">Todos</option>
            <option value="asignado">Asignados</option>
            <option value="en_proceso">En Proceso</option>
            <option value="completado">Completados</option>
          </select>
        </div>

        {/* Lista de Solicitudes */}
        {solicitudes.length === 0 ? (
          <div className="sin-solicitudes">
            <p>No tienes servicios {filtroEstado || "asignados"}</p>
          </div>
        ) : (
          <div className="solicitudes-grid">
            {solicitudes.map((s) => (
              <div key={s.id} className="tarjeta-solicitud">
                <div className="tarjeta-header">
                  <div className="tarjeta-usuario">{s.cliente_nombre}</div>
                  <span
                    className="tarjeta-estado"
                    style={{ backgroundColor: getEstadoColor(s.estado) }}
                  >
                    {s.estado}
                  </span>
                </div>

                <div className="tarjeta-body">
                  <div className="tarjeta-item">
                    <span className="tarjeta-label">Teléfono:</span>
                    <span className="tarjeta-valor">
                      <a href={`tel:${s.cliente_telefono}`}>{s.cliente_telefono}</a>
                    </span>
                  </div>

                  <div className="tarjeta-item">
                    <span className="tarjeta-label">Servicio:</span>
                    <span className="tarjeta-servicio">{s.servicio}</span>
                  </div>

                  <div className="tarjeta-item">
                    <span className="tarjeta-label">Descripción:</span>
                    <span className="tarjeta-valor">{s.trabajo}</span>
                  </div>

                  <div className="tarjeta-item">
                    <span className="tarjeta-label">Dirección:</span>
                    <span className="tarjeta-valor">{s.direccion}</span>
                  </div>
                </div>

                <div className="tarjeta-footer">
                  <div className="tarjeta-fecha-hora">
                    <span>📅 {s.fecha}</span>
                    <span>🕐 {s.hora}</span>
                  </div>

                  <div className="tarjeta-acciones">
                    {s.estado === "asignado" && (
                      <button
                        className="btn-iniciar"
                        onClick={() => iniciarServicio(s.id)}
                      >
                        Iniciar
                      </button>
                    )}

                    {s.estado === "en_proceso" && (
                      <button
                        className="btn-completar"
                        onClick={() => completarServicio(s.id)}
                      >
                        Completar
                      </button>
                    )}

                    {s.estado === "completado" && (
                      <span className="completado-badge">✓ Completado</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}