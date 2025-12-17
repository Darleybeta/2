import React, { useState } from "react";
import UsuariosAdmin from "../Componentes/UsuariosAdmin";
import ServiciosAdmin from "../Componentes/ServiciosAdmin";
import TecnicosAdmin from "../Componentes/TecnicosAdmin";
import Encabezado from "../Componentes/Encabezado";
import "../Css/AdminPanel.css";

export default function AdminPanel() {
    const [seccion, setSeccion] = useState("usuarios");

    return (
        <div>
        <Encabezado />
        <div className="admin-container">
            <aside className="admin-sidebar">
                <h2 className="admin-title">Panel Admin</h2>

                <button 
                    className={`admin-btn ${seccion === "usuarios" ? "active" : ""}`}
                    onClick={() => setSeccion("usuarios")}
                >
                    Usuarios
                </button>

                <button 
                    className={`admin-btn ${seccion === "servicios" ? "active" : ""}`}
                    onClick={() => setSeccion("servicios")}
                >
                    Servicios
                </button>

                <button 
                    className={`admin-btn ${seccion === "tecnicos" ? "active" : ""}`}
                    onClick={() => setSeccion("tecnicos")}
                >
                    Técnicos
                </button>
            </aside>

            <main className="admin-content">
                {seccion === "usuarios" && <UsuariosAdmin />}
                {seccion === "servicios" && <ServiciosAdmin />}
                {seccion === "tecnicos" && <TecnicosAdmin />}
            </main>

        </div>
        </div>
    );
}
