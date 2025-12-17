import React, { useState, useEffect } from "react";

const API_URL = "http://localhost:3001";

export default function ServiciosAdmin() {
    const [servicios, setServicios] = useState([]);
    const [tecnicos, setTecnicos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtroEstado, setFiltroEstado] = useState("");
    const [modalAsignar, setModalAsignar] = useState(false);
    const [servicioSeleccionado, setServicioSeleccionado] = useState(null);
    const [tecnicoSeleccionado, setTecnicoSeleccionado] = useState("");

    useEffect(() => {
        cargarDatos();
    }, [filtroEstado]);

    const cargarDatos = async () => {
        setLoading(true);
        try {
            // Cargar servicios
            const urlServicios = filtroEstado
                ? `${API_URL}/api/admin/servicios?estado=${filtroEstado}`
                : `${API_URL}/api/admin/servicios`;

            const resServicios = await fetch(urlServicios);
            const dataServicios = await resServicios.json();
            setServicios(dataServicios);

            // Cargar técnicos
            const resTecnicos = await fetch(`${API_URL}/api/admin/tecnicos`);
            const dataTecnicos = await resTecnicos.json();
            setTecnicos(dataTecnicos);
        } catch (error) {
            console.error("Error al cargar servicios:", error);
            alert("Error al cargar servicios del servidor");
        } finally {
            setLoading(false);
        }
    };

    const abrirModalAsignar = (servicio) => {
        setServicioSeleccionado(servicio);
        setTecnicoSeleccionado(servicio.tecnico_id || "");
        setModalAsignar(true);
    };

    const asignarTecnico = async () => {
        if (!tecnicoSeleccionado) {
            alert("Selecciona un técnico");
            return;
        }

        try {
            const response = await fetch(
                `${API_URL}/api/admin/asignar-tecnico/${servicioSeleccionado.id}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ tecnico_id: tecnicoSeleccionado }),
                }
            );

            const data = await response.json();

            if (data.success) {
                alert("✅ Técnico asignado correctamente");
                setModalAsignar(false);
                setTecnicoSeleccionado("");
                cargarDatos();
            } else {
                alert("❌ Error al asignar técnico");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error al asignar técnico");
        }
    };

    const cambiarEstado = async (servicioId) => {
        const nuevoEstado = prompt(
            "Ingresa el nuevo estado:\n- pendiente\n- asignado\n- en_proceso\n- completado\n- cancelado"
        );

        if (!nuevoEstado) return;

        const estadosValidos = [
            "pendiente",
            "asignado",
            "en_proceso",
            "completado",
            "cancelado",
        ];

        if (!estadosValidos.includes(nuevoEstado)) {
            alert("Estado inválido");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/admin/estado/${servicioId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ estado: nuevoEstado }),
            });

            const data = await response.json();

            if (data.success) {
                alert("✅ Estado actualizado correctamente");
                cargarDatos();
            } else {
                alert("❌ Error al actualizar estado");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error al actualizar estado");
        }
    };

    const eliminarServicio = async (servicioId) => {
        if (!window.confirm("¿Estás seguro de eliminar este servicio?")) return;

        try {
            const response = await fetch(`${API_URL}/api/admin/servicio/${servicioId}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (data.success) {
                alert("✅ Servicio eliminado correctamente");
                cargarDatos();
            } else {
                alert("❌ Error al eliminar servicio");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error al eliminar servicio");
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

    if (loading) {
        return <div className="loading-container">Cargando servicios...</div>;
    }

    return (
        <div>
            <h2 className="admin-section-title">Administrar Servicios</h2>

            <div style={{ marginBottom: "20px" }}>
                <label>Filtrar por estado: </label>
                <select
                    className="service-form select"
                    value={filtroEstado}
                    onChange={(e) => setFiltroEstado(e.target.value)}
                    style={{ marginLeft: "10px", padding: "8px" }}
                >
                    <option value="">Todos</option>
                    <option value="pendiente">Pendiente</option>
                    <option value="asignado">Asignado</option>
                    <option value="en_proceso">En Proceso</option>
                    <option value="completado">Completado</option>
                    <option value="cancelado">Cancelado</option>
                </select>

                <button
                    className="add-btn"
                    onClick={cargarDatos}
                    style={{ marginLeft: "10px" }}
                >
                    🔄 Refrescar
                </button>
            </div>

            {servicios.length === 0 ? (
                <p style={{ textAlign: "center", padding: "20px" }}>
                    No hay servicios{" "}
                    {filtroEstado ? `en estado "${filtroEstado}"` : "registrados"}
                </p>
            ) : (
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Cliente</th>
                            <th>Servicio</th>
                            <th>Fecha</th>
                            <th>Hora</th>
                            <th>Estado</th>
                            <th>Técnico</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {servicios.map((s) => (
                            <tr key={s.id}>
                                <td>{s.id}</td>
                                <td>{s.cliente_nombre}</td>
                                <td>{s.servicio}</td>
                                <td>{s.fecha}</td>
                                <td>{s.hora}</td>
                                <td>
                                    <span
                                        className="estado-badge"
                                        style={{
                                            backgroundColor: getEstadoColor(s.estado),
                                            padding: "5px 10px",
                                            borderRadius: "15px",
                                            color: "white",
                                            fontSize: "11px",
                                            fontWeight: "bold",
                                        }}
                                    >
                                        {s.estado}
                                    </span>
                                </td>
                                <td>{s.tecnico_nombre || "Sin asignar"}</td>
                                <td>
                                    <button
                                        className="edit-btn"
                                        onClick={() => abrirModalAsignar(s)}
                                        style={{ marginRight: "5px" }}
                                    >
                                        {s.tecnico_id ? "Reasignar" : "Asignar"} Técnico
                                    </button>

                                    <button
                                        className="view-btn"
                                        onClick={() => cambiarEstado(s.id)}
                                        style={{ marginRight: "5px" }}
                                    >
                                        Cambiar Estado
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => eliminarServicio(s.id)}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {/* Modal Asignar Técnico */}
            {modalAsignar && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: "rgba(0,0,0,0.7)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        zIndex: 1000,
                    }}
                    onClick={() => setModalAsignar(false)}
                >
                    <div
                        style={{
                            background: "white",
                            padding: "30px",
                            borderRadius: "10px",
                            maxWidth: "500px",
                            width: "90%",
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3>Asignar Técnico</h3>

                        <div style={{ marginBottom: "15px" }}>
                            <p>
                                <strong>Servicio:</strong> {servicioSeleccionado?.servicio}
                            </p>
                            <p>
                                <strong>Cliente:</strong> {servicioSeleccionado?.cliente_nombre}
                            </p>
                            <p>
                                <strong>Trabajo:</strong> {servicioSeleccionado?.trabajo}
                            </p>
                        </div>

                        <select
                            value={tecnicoSeleccionado}
                            onChange={(e) => setTecnicoSeleccionado(e.target.value)}
                            style={{
                                width: "100%",
                                padding: "10px",
                                marginBottom: "20px",
                                borderRadius: "5px",
                                border: "1px solid #ddd",
                            }}
                        >
                            <option value="">Selecciona un técnico</option>
                            {tecnicos.map((t) => (
                                <option key={t.id} value={t.id}>
                                    {t.nombre} - {t.especialidad}
                                </option>
                            ))}
                        </select>

                        <div style={{ display: "flex", gap: "10px" }}>
                            <button
                                onClick={asignarTecnico}
                                className="edit-btn"
                                style={{ flex: 1 }}
                            >
                                Asignar
                            </button>
                            <button
                                onClick={() => setModalAsignar(false)}
                                className="delete-btn"
                                style={{ flex: 1 }}
                            >
                                Cancelar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div
                style={{
                    marginTop: "30px",
                    padding: "15px",
                    background: "#e3f2fd",
                    borderRadius: "5px",
                    borderLeft: "4px solid #2196f3",
                }}
            >
                <strong>ℹ️ Estados disponibles:</strong>
                <ul style={{ marginTop: "10px", paddingLeft: "20px" }}>
                    <li>
                        <strong>pendiente:</strong> Solicitud creada, esperando asignación
                    </li>
                    <li>
                        <strong>asignado:</strong> Técnico asignado al servicio
                    </li>
                    <li>
                        <strong>en_proceso:</strong> Técnico trabajando en el servicio
                    </li>
                    <li>
                        <strong>completado:</strong> Servicio finalizado exitosamente
                    </li>
                    <li>
                        <strong>cancelado:</strong> Servicio cancelado
                    </li>
                </ul>
            </div>
        </div>
    );
}