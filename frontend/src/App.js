import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavigationBar from "./components/Navbar";
import Home from "./pages/Home";
import PacienteList from "./pages/PacienteList";
import CadastrarPaciente from "./pages/CadastrarPaciente";
import Diagnostico from "./pages/Diagnostico";
import Dashboard from "./pages/Dashboard";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  return (
    <Router>
      <NavigationBar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pacientes" element={<PacienteList />} />
          <Route path="/cadastrar" element={<CadastrarPaciente />} />
          <Route path="/diagnostico" element={<Diagnostico />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
