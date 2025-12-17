import React, { useState, useEffect } from "react";
import "../Css/Modalperfil.css";

const API_URL = "http://localhost:3001";

export default function ModalPerfil({ onClose }) {
    const [userData, setUserData] = useState(null);
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [telefono, setTelefono] = useState("");
    const [foto, setFoto] = useState("https://cdn-icons-png.flaticon.com/512/149/149071.png");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        cargarDatosUsuario();
    }, []);

    const cargarDatosUsuario = async () => {
        const user = JSON.parse(localStorage.getItem("user"));
        
        if (!user) {
            alert("No hay usuario logueado");
            onClose();
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/usuario/${user.id}`);
            const data = await response.json();
            
            setUserData(data);
            setNombre(data.nombre);
            setCorreo(data.correo);
            setTelefono(data.telefono || "");
            setFoto(data.foto || "https://cdn-icons-png.flaticon.com/512/149/149071.png");
        } catch (error) {
            console.error("Error al cargar datos:", error);
            // Usar datos del localStorage como fallback
            setNombre(user.name);
            setCorreo(user.email);
            setTelefono(user.telefono || "");
        } finally {
            setLoading(false);
        }
    };

    const guardarCambios = async () => {
        // Por ahora guardamos solo en localStorage
        // Puedes agregar un endpoint PUT para actualizar en la BD
        const user = JSON.parse(localStorage.getItem("user"));
        
        const updatedUser = {
            ...user,
            name: nombre,
            email: correo,
            telefono: telefono
        };

        localStorage.setItem("user", JSON.stringify(updatedUser));
        
        alert("✅ Cambios guardados localmente");
        onClose();
    };

    if (loading) {
        return (
            <div className="perfil-overlay">
                <div className="perfil-box">
                    <p style={{ textAlign: "center", padding: "20px" }}>
                        Cargando datos...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="perfil-overlay">
            <div className="perfil-box">
                <h2 className="perfil-title">Editar Perfil</h2>

                <div className="perfil-content">
                    <img 
                        src={foto}
                        alt="Perfil"
                        className="perfil-avatar"
                    />

                    <label className="perfil-label">Nombre</label>
                    <input 
                        type="text"
                        value={nombre}
                        onChange={e => setNombre(e.target.value)}
                        className="perfil-input"
                    />

                    <label className="perfil-label">Correo</label>
                    <input 
                        type="email"
                        value={correo}
                        onChange={e => setCorreo(e.target.value)}
                        className="perfil-input"
                        disabled
                        style={{ background: "#f0f0f0", cursor: "not-allowed" }}
                    />
                    <small style={{ color: "#666", fontSize: "12px" }}>
                        El correo no se puede cambiar
                    </small>

                    <label className="perfil-label">Teléfono</label>
                    <input 
                        type="text"
                        value={telefono}
                        onChange={e => setTelefono(e.target.value)}
                        className="perfil-input"
                    />

                    <label className="perfil-label">Foto (URL)</label>
                    <input 
                        type="text"
                        value={foto}
                        onChange={e => setFoto(e.target.value)}
                        className="perfil-input"
                    />

                    {userData && (
                        <div style={{ 
                            marginTop: "15px", 
                            padding: "10px", 
                            background: "#e3f2fd", 
                            borderRadius: "5px" 
                        }}>
                            <strong>Rol:</strong> {userData.rol} <br />
                            {userData.especialidad && (
                                <><strong>Especialidad:</strong> {userData.especialidad}</>
                            )}
                        </div>
                    )}
                </div>

                <div className="perfil-buttons">
                    <button className="perfil-save" onClick={guardarCambios}>
                        Guardar cambios
                    </button>

                    <button className="perfil-close" onClick={onClose}>
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
}