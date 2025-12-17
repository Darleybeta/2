import React, { useState, useEffect } from "react";
import "../Css/Modalperfil.css";

export default function ModalAdminUsu({ isOpen, onClose, userData, onSave }) {
    const [formData, setFormData] = useState({
        id: "",
        nombre: "",
        correo: "",
        telefono: "",
        rol: "",
        foto: ""
    });

    useEffect(() => {
        if (userData) {
            setFormData(userData);
        }
    }, [userData]);

    if (!isOpen) return null;

    return (
        <div className="perfil-overlay">
            <div className="perfil-box">
                <h2 className="perfil-title">Editar Usuario</h2>

                <img
                    src={formData.foto}
                    alt="foto"
                    className="perfil-avatar"
                />

                <div className="perfil-content">
                    <div>
                        <label className="perfil-label">Nombre</label>
                        <input
                            type="text"
                            className="perfil-input"
                            value={formData.nombre}
                            onChange={(e) =>
                                setFormData({ ...formData, nombre: e.target.value })
                            }
                        />
                    </div>

                    <div>
                        <label className="perfil-label">Correo</label>
                        <input
                            type="email"
                            className="perfil-input"
                            value={formData.correo}
                            onChange={(e) =>
                                setFormData({ ...formData, correo: e.target.value })
                            }
                        />
                    </div>

                    <div>
                        <label className="perfil-label">Teléfono</label>
                        <input
                            type="text"
                            className="perfil-input"
                            value={formData.telefono}
                            onChange={(e) =>
                                setFormData({ ...formData, telefono: e.target.value })
                            }
                        />
                    </div>

                    <div>
                        <label className="perfil-label">Rol</label>
                        <select
                            className="perfil-input"
                            value={formData.rol}
                            onChange={(e) =>
                                setFormData({ ...formData, rol: e.target.value })
                            }
                        >
                            <option value="Usuario">Usuario</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>

                    <div>
                        <label className="perfil-label">Foto (URL)</label>
                        <input
                            type="text"
                            className="perfil-input"
                            value={formData.foto}
                            onChange={(e) =>
                                setFormData({ ...formData, foto: e.target.value })
                            }
                        />
                    </div>
                </div>

                <div className="perfil-buttons">
                    <button
                        className="perfil-save"
                        onClick={() => {
                            onSave(formData);
                            onClose();
                        }}
                    >
                        Guardar
                    </button>

                    <button className="perfil-close" onClick={onClose}>
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
}