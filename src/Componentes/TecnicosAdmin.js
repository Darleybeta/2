import React, { useState, useEffect } from "react";
import ModalAdminTec from "../Componentes/ModalAdminTec";

const API_URL = "http://localhost:3001";

export default function TecnicosAdmin() {
    const [tecnicos, setTecnicos] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedTec, setSelectedTec] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        cargarTecnicos();
    }, []);

    const cargarTecnicos = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/api/admin/tecnicos`);
            const data = await response.json();
            setTecnicos(data);
        } catch (error) {
            console.error("Error al cargar técnicos:", error);
            alert("Error al cargar técnicos del servidor");
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (tec) => {
        setSelectedTec(tec);
        setModalOpen(true);
    };

    const handleSave = async (updatedTec) => {
        try {
            const response = await fetch(`${API_URL}/api/admin/usuario/${updatedTec.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nombre: updatedTec.nombre,
                    telefono: updatedTec.telefono,
                    rol: "tecnico",
                    especialidad: updatedTec.especialidad,
                }),
            });

            const data = await response.json();

            if (data.success) {
                alert("✅ Técnico actualizado correctamente");
                cargarTecnicos(); // Recargar lista
            } else {
                alert("❌ Error al actualizar técnico");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error al actualizar técnico");
        }
    };

    const eliminarTecnico = async (tecnicoId, nombreTecnico) => {
        if (!window.confirm(`¿Estás seguro de eliminar a ${nombreTecnico}?`)) return;

        try {
            const response = await fetch(`${API_URL}/api/admin/usuario/${tecnicoId}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (data.success) {
                alert("✅ Técnico eliminado correctamente");
                cargarTecnicos(); // Recargar lista
            } else {
                alert("❌ Error al eliminar técnico");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error al eliminar técnico");
        }
    };

    const verEstadisticas = async (tecnicoId, nombre) => {
        try {
            const response = await fetch(`${API_URL}/api/tecnico/estadisticas/${tecnicoId}`);
            const stats = await response.json();

            alert(`
ESTADÍSTICAS DE ${nombre.toUpperCase()}

📊 Total asignados: ${stats.total_asignados}
⏳ Por iniciar: ${stats.pendientes}
⚙️ En proceso: ${stats.en_proceso}
✅ Completados: ${stats.completados}
            `);
        } catch (error) {
            console.error("Error:", error);
            alert("Error al cargar estadísticas");
        }
    };

    if (loading) {
        return <div className="loading-container">Cargando técnicos...</div>;
    }

    return (
        <div>
            <h2 className="admin-section-title">Administrar Técnicos</h2>

            {tecnicos.length === 0 ? (
                <p style={{ textAlign: "center", padding: "20px" }}>
                    No hay técnicos registrados
                </p>
            ) : (
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Especialidad</th>
                            <th>Correo</th>
                            <th>Teléfono</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tecnicos.map((t) => (
                            <tr key={t.id}>
                                <td>{t.id}</td>
                                <td>{t.nombre}</td>
                                <td>{t.especialidad}</td>
                                <td>{t.correo}</td>
                                <td>{t.telefono}</td>
                                <td>
                                    <button
                                        className="edit-btn"
                                        onClick={() => handleOpenModal(t)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className="view-btn"
                                        onClick={() => verEstadisticas(t.id, t.nombre)}
                                        style={{ marginLeft: "5px" }}
                                    >
                                        Estadísticas
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => eliminarTecnico(t.id, t.nombre)}
                                        style={{ marginLeft: "5px" }}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <ModalAdminTec
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                userData={selectedTec}
                onSave={handleSave}
            />
        </div>
    );
}