import { Navigate } from "react-router-dom";

export default function Protegerrutas({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/" replace />;
  }

  // El rol viene como 'tipo' desde el login PHP
  const userRole = user.tipo
    ?.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const requiredRole = role
    ?.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  // Mapeo de roles: cliente = usuario
  const roleMap = {
    cliente: "usuario",
    usuario: "usuario",
    tecnico: "tecnico",
    admin: "admin"
  };

  const mappedUserRole = roleMap[userRole] || userRole;
  const mappedRequiredRole = roleMap[requiredRole] || requiredRole;

  if (role && mappedUserRole !== mappedRequiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}