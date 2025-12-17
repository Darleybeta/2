import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Formuini from "../Paginas/Formuini";
import Formuregis from "../Paginas/Formuregis";
import Servicios from "../Paginas/Servicios";
import AdminPanel from "../Paginas/Admin";
import Tecnicos from "../Paginas/Tecnicos";
import Protegerrutas from "../Componentes/Protegerrutas";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Formuini />} />
        <Route path="/registro" element={<Formuregis />} />

        <Route
          path="/servicios"
          element={
            <Protegerrutas role="usuario">
              <Servicios />
            </Protegerrutas>
          }
        />

        <Route
          path="/admin"
          element={
            <Protegerrutas role="admin">
              <AdminPanel />
            </Protegerrutas>
          }
        />

        <Route
          path="/tecnicos"
          element={
            <Protegerrutas role="tecnico">
              <Tecnicos />
            </Protegerrutas>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
