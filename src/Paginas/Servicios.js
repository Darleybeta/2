import React, { useState, useEffect } from "react";
import Encabezado from "../Componentes/Encabezado";
import "../Css/Servicios.css";

const API_URL = "http://localhost:3001";

export default function Servicios() {
  const servicios = ["Fontanería", "Carpintería", "Mecánica", "Electricidad", "Albañilería", "General"];

  const [modalOpen, setModalOpen] = useState(false);
  const [servicioActual, setServicioActual] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [direccion, setDireccion] = useState("");
  const [tecnicos, setTecnicos] = useState([]);
  const [tecnicoSeleccionado, setTecnicoSeleccionado] = useState("");
  const [vistaActual, setVistaActual] = useState("crear"); // "crear" o "historial"
  const [misSolicitudes, setMisSolicitudes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (modalOpen) {
      cargarTecnicos();
    }
  }, [modalOpen]);

  useEffect(() => {
    if (vistaActual === "historial") {
      cargarMisSolicitudes();
    }
  }, [vistaActual]);

  const cargarTecnicos = async () => {
    try {
      const response = await fetch(`${API_URL}/api/admin/tecnicos`);
      const data = await response.json();
      setTecnicos(data);
    } catch (error) {
      console.error("Error al cargar técnicos:", error);
    }
  };

  const cargarMisSolicitudes = async () => {
    setLoading(true);
    const user = JSON.parse(localStorage.getItem("user"));

    try {
      const response = await fetch(`${API_URL}/api/servicios/usuario/${user.id}`);
      const data = await response.json();
      setMisSolicitudes(data);
    } catch (error) {
      console.error("Error:", error);
      alert("Error al cargar solicitudes");
    } finally {
      setLoading(false);
    }
  };

  const abrirModal = (s) => {
    setServicioActual(s);
    setModalOpen(true);
  };

  const cerrarModal = () => {
    setModalOpen(false);
    setDescripcion("");
    setFecha("");
    setHora("");
    setDireccion("");
    setTecnicoSeleccionado("");
  };

  const agregarSolicitud = async () => {
    if (!descripcion || !fecha || !hora || !direccion) {
      alert("Por favor completa todos los campos");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    try {
      // Primero crear la solicitud
      const response = await fetch(`${API_URL}/api/solicitudes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          servicio: servicioActual,
          trabajo: descripcion,
          fecha,
          hora,
          direccion,
          usuario_id: user.id,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Si seleccionó técnico, asignarlo
        if (tecnicoSeleccionado) {
          await fetch(`${API_URL}/api/admin/asignar-tecnico/${data.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ tecnico_id: tecnicoSeleccionado }),
          });
          alert("¡Solicitud creada y técnico asignado!");
        } else {
          alert("¡Solicitud creada exitosamente!");
        }
        cerrarModal();
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error al crear solicitud");
    }
  };

  const getEstadoColor = (estado) => {
    const colores = {
      pendiente: "#FFA500",
      asignado: "#0066CC",
      en_proceso: "#9B59B6",
      completado: "#27AE60",
      cancelado: "#E74C3C",
    };
    return colores[estado] || "#666";
  };

  const getEstadoTexto = (estado) => {
    const textos = {
      pendiente: "⏳ Pendiente",
      asignado: "👨‍🔧 Asignado",
      en_proceso: "⚙️ En Proceso",
      completado: "✅ Completado",
      cancelado: "❌ Cancelado",
    };
    return textos[estado] || estado;
  };

  return (
    <>
      <Encabezado />
      
      <div className="service-container">
        {/* Pestañas de navegación */}
        <div className="vista-tabs">
          <button
            className={vistaActual === "crear" ? "tab-btn tab-active" : "tab-btn tab-inactive"}
            onClick={() => setVistaActual("crear")}
          >
            📝 Solicitar Servicio
          </button>
          <button
            className={vistaActual === "historial" ? "tab-btn tab-active" : "tab-btn tab-inactive"}
            onClick={() => setVistaActual("historial")}
          >
            📋 Mis Solicitudes
          </button>
        </div>

        {/* Vista: Crear Solicitud */}
        {vistaActual === "crear" && (
          <>
            <h1 className="main-title">Solicitar Servicio</h1>

            <div className="buttons-container">
              {servicios.map((s, i) => (
                <button key={i} className="service-btn" onClick={() => abrirModal(s)}>
                  {s}
                </button>
              ))}
            </div>
          </>
        )}

        {/* Vista: Mis Solicitudes */}
        {vistaActual === "historial" && (
          <>
            <h1 className="subtitle">Mis Solicitudes</h1>

            {loading ? (
              <p className="no-solicitudes">Cargando solicitudes...</p>
            ) : misSolicitudes.length === 0 ? (
              <div style={{ textAlign: "center", marginTop: "40px" }}>
                <p className="no-solicitudes">No tienes solicitudes aún</p>
                <button
                  className="service-btn"
                  onClick={() => setVistaActual("crear")}
                  style={{ marginTop: "20px" }}
                >
                  Crear mi primera solicitud
                </button>
              </div>
            ) : (
              <div className="lista-container">
                {misSolicitudes.map((sol) => (
                  <div key={sol.id} className="solicitud-card">
                    <div style={{ 
                      display: "flex", 
                      justifyContent: "space-between", 
                      alignItems: "center",
                      marginBottom: "15px",
                      paddingBottom: "10px",
                      borderBottom: "1px solid #2a2a32"
                    }}>
                      <h3 style={{ margin: 0, color: "#4cc9f0" }}>{sol.servicio}</h3>
                      <span
                        style={{
                          backgroundColor: getEstadoColor(sol.estado),
                          padding: "6px 12px",
                          borderRadius: "15px",
                          color: "white",
                          fontSize: "11px",
                          fontWeight: "bold",
                          textTransform: "uppercase",
                        }}
                      >
                        {getEstadoTexto(sol.estado)}
                      </span>
                    </div>

                    <p style={{ color: "#d1d1d1", marginBottom: "8px" }}>
                      <strong style={{ color: "#4895ef" }}>Trabajo:</strong> {sol.trabajo}
                    </p>
                    <p style={{ color: "#d1d1d1", marginBottom: "8px" }}>
                      <strong style={{ color: "#4895ef" }}>Fecha:</strong> {sol.fecha} a las {sol.hora}
                    </p>
                    <p style={{ color: "#d1d1d1", marginBottom: "8px" }}>
                      <strong style={{ color: "#4895ef" }}>Dirección:</strong> {sol.direccion}
                    </p>

                    {sol.tecnico_nombre && (
                      <p style={{ color: "#d1d1d1", marginBottom: "8px" }}>
                        <strong style={{ color: "#4895ef" }}>Técnico asignado:</strong> {sol.tecnico_nombre}
                      </p>
                    )}

                    {sol.comentario_tecnico && (
                      <div
                        style={{
                          marginTop: "15px",
                          padding: "12px",
                          background: "linear-gradient(135deg, #1b4d3e 0%, #0d2818 100%)",
                          borderLeft: "4px solid #4cc9f0",
                          borderRadius: "8px",
                        }}
                      >
                        <strong style={{ color: "#4cc9f0", display: "block", marginBottom: "5px" }}>
                          Comentario del técnico:
                        </strong>
                        <p style={{ margin: 0, fontStyle: "italic", color: "#b8f5ff", fontSize: "0.9rem" }}>
                          {sol.comentario_tecnico}
                        </p>
                      </div>
                    )}

                    <p style={{ 
                      marginTop: "15px", 
                      paddingTop: "10px", 
                      borderTop: "1px solid #2a2a32",
                      textAlign: "right",
                      color: "#7f8c8d",
                      fontSize: "12px"
                    }}>
                      Creado: {sol.created_at}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Modal para crear solicitud */}
        {modalOpen && (
          <div className="modal-overlay">
            <div className="modal-box">
              <h2 className="modal-title">Solicitar {servicioActual}</h2>

              <label style={{ color: "#4cc9f0", fontWeight: 600, display: "block", marginTop: "15px" }}>
                Descripción del trabajo:
              </label>
              <textarea
                className="modal-input"
                placeholder="Describe el trabajo que necesitas"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                rows="4"
                style={{ 
                  resize: "vertical",
                  minHeight: "100px",
                  fontFamily: "inherit"
                }}
              />

              <label style={{ color: "#4cc9f0", fontWeight: 600, display: "block", marginTop: "15px" }}>
                Fecha:
              </label>
              <input
                type="date"
                className="modal-input"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />

              <label style={{ color: "#4cc9f0", fontWeight: 600, display: "block", marginTop: "15px" }}>
                Hora:
              </label>
              <input
                type="time"
                className="modal-input"
                value={hora}
                onChange={(e) => setHora(e.target.value)}
              />

              <label style={{ color: "#4cc9f0", fontWeight: 600, display: "block", marginTop: "15px" }}>
                Dirección:
              </label>
              <input
                type="text"
                className="modal-input"
                placeholder="Dirección completa"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
              />

              <label style={{ color: "#4cc9f0", fontWeight: 600, display: "block", marginTop: "15px" }}>
                Técnico (opcional):
              </label>
              <select
                className="modal-input"
                value={tecnicoSeleccionado}
                onChange={(e) => setTecnicoSeleccionado(e.target.value)}
              >
                <option value="">Asignar después</option>
                {tecnicos.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.nombre} - {t.especialidad}
                  </option>
                ))}
              </select>

              <div className="modal-buttons">
                <button onClick={agregarSolicitud} className="btn solicitar">
                  Solicitar
                </button>
                <button onClick={cerrarModal} className="btn cancelar">
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}