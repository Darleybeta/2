import React, { useState, useEffect } from "react";
import "../Css/AdminUsu.css";
import ModalAdminUsu from "../Componentes/ModalAdminUsu";

const API_URL = "http://localhost:3001";

export default function UsuariosAdmin() {
    const [usuarios, setUsuarios] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [filtroRol, setFiltroRol] = useState("");

    useEffect(() => {
        cargarUsuarios();
    }, [filtroRol]);

    const cargarUsuarios = async () => {
        setLoading(true);
        try {
            const url = filtroRol
                ? `${API_URL}/api/admin/usuarios?rol=${filtroRol}`
                : `${API_URL}/api/admin/usuarios`;

            const response = await fetch(url);
            const data = await response.json();

            // Agregar foto por defecto si no existe
            const usuariosConFoto = data.map((u) => ({
                ...u,
                foto: u.foto || "https://cdn-icons-png.flaticon.com/512/149/149071.png",
            }));

            setUsuarios(usuariosConFoto);
        } catch (error) {
            console.error("Error al cargar usuarios:", error);
            alert("Error al cargar usuarios del servidor");
        } finally {
            setLoading(false);
        }
    };

    const abrirModal = (user) => {
        setSelectedUser(user);
        setShowModal(true);
    };

    const guardarCambios = async (updatedUser) => {
        try {
            const response = await fetch(`${API_URL}/api/admin/usuario/${updatedUser.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nombre: updatedUser.nombre,
                    telefono: updatedUser.telefono,
                    rol: updatedUser.rol,
                    especialidad: updatedUser.especialidad,
                }),
            });

            const data = await response.json();

            if (data.success) {
                alert("✅ Usuario actualizado correctamente");
                cargarUsuarios(); // Recargar lista
            } else {
                alert("❌ Error al actualizar usuario");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error al actualizar usuario");
        }
    };

    const eliminarUsuario = async (userId, nombreUsuario) => {
        if (!window.confirm(`¿Estás seguro de eliminar a ${nombreUsuario}?`)) return;

        try {
            const response = await fetch(`${API_URL}/api/admin/usuario/${userId}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (data.success) {
                alert("✅ Usuario eliminado correctamente");
                cargarUsuarios(); // Recargar lista
            } else {
                alert("❌ Error al eliminar usuario");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error al eliminar usuario");
        }
    };

    if (loading) {
        return <div className="loading-container">Cargando usuarios...</div>;
    }

    return (
        <div>
            <h2 className="admin-section-title">Administrar Usuarios</h2>

            {/* Filtro por rol */}
            <div style={{ marginBottom: "20px" }}>
                <label>Filtrar por rol: </label>
                <select
                    className="service-form select"
                    value={filtroRol}
                    onChange={(e) => setFiltroRol(e.target.value)}
                    style={{ marginLeft: "10px", padding: "8px" }}
                >
                    <option value="">Todos</option>
                    <option value="cliente">Clientes</option>
                    <option value="tecnico">Técnicos</option>
                    <option value="admin">Administradores</option>
                </select>
            </div>

            {usuarios.length === 0 ? (
                <p style={{ textAlign: "center", padding: "20px" }}>
                    No hay usuarios {filtroRol ? `con rol "${filtroRol}"` : "registrados"}
                </p>
            ) : (
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Correo</th>
                            <th>Teléfono</th>
                            <th>Rol</th>
                            <th>Especialidad</th>
                            <th>Foto</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {usuarios.map((u) => (
                            <tr key={u.id}>
                                <td>{u.id}</td>
                                <td>{u.nombre}</td>
                                <td>{u.correo}</td>
                                <td>{u.telefono}</td>
                                <td>
                                    <span className={`badge-rol badge-${u.rol}`}>
                                        {u.rol}
                                    </span>
                                </td>
                                <td>{u.especialidad || "N/A"}</td>
                                <td>
                                    <img
                                        src={u.foto}
                                        alt="perfil"
                                        width="40"
                                        height="40"
                                        style={{ borderRadius: "50%" }}
                                    />
                                </td>
                                <td>
                                    <button
                                        className="edit-btn"
                                        onClick={() => abrirModal(u)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => eliminarUsuario(u.id, u.nombre)}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <ModalAdminUsu
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                userData={selectedUser}
                onSave={guardarCambios}
            />
        </div>
    );
}