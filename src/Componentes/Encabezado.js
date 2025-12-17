import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Css/Encabezado.css";
import ModalPerfil from "../Componentes/Modalperfil";

export default function Encabezado() {
    const [openModal, setOpenModal] = useState(false);
    const navigate = useNavigate();

    const cerrarSesion = () => {
        if (window.confirm("¿Estás seguro de cerrar sesión?")) {
            localStorage.removeItem("user");
            navigate("/");
        }
    };

    return (
        <>
            <header className="header">
                <div 
                    className="header-left" 
                    onClick={() => setOpenModal(true)}
                    style={{ cursor: "pointer" }}
                >
                    <img 
                        src="https://cdn-icons-png.flaticon.com/512/149/149071.png" 
                        alt="Perfil" 
                        className="header-icon" 
                    />
                    <h1 className="header-title">Perfil</h1>
                </div>

                <button className="logout-btn" onClick={cerrarSesion}>
                    Cerrar sesión
                </button>
            </header>

            {openModal && <ModalPerfil onClose={() => setOpenModal(false)} />}
        </>
    );
}