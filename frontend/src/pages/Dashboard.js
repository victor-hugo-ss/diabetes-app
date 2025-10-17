import React, { useState } from "react";
import { Container, Form } from "react-bootstrap";
import "../styles/Dashboard.css";
import GraficoDiagnostico from "../components/GraficoDiagnostico";
import GraficoSexo from "../components/GraficoSexo";
import GraficoFaixaEtaria from "../components/GraficoFaixaEtaria";
import GraficoCorrelacao from "../components/GraficoCorrelacao";
import GraficoGlicoseHbA1c from "../components/GraficoGlicoseHbA1c";

const Dashboard = () => {
  const [graficoAtual, setGraficoAtual] = useState("diagnostico");

  return (
    <Container className="dashboard-container mt-4">
      <h2 className="text-center mb-4">📊 Dashboard de Pacientes</h2>

      {/* 📌 Filtro para selecionar gráfico */}
      <Form.Group controlId="graficoSelect" className="dashboard-filter">
        <Form.Label>Escolha um gráfico:</Form.Label>
        <Form.Control as="select" value={graficoAtual} onChange={(e) => setGraficoAtual(e.target.value)}>
          <option value="diagnostico">Distribuição de Diagnósticos</option>
          <option value="sexo">Distribuição por Sexo</option>
          <option value="faixa-etaria">Distribuição por Faixa Etária</option>
          <option value="correlacao">Correlação de Doenças</option>
          <option value="glicose-hba1c">Média Glicose & HbA1c</option>
        </Form.Control>
      </Form.Group>

      {/* 📌 Renderizando o gráfico selecionado */}
      <div className="dashboard-graph">
        {graficoAtual === "diagnostico" && <GraficoDiagnostico />}
        {graficoAtual === "sexo" && <GraficoSexo />}
        {graficoAtual === "faixa-etaria" && <GraficoFaixaEtaria />}
        {graficoAtual === "correlacao" && <GraficoCorrelacao />}
        {graficoAtual === "glicose-hba1c" && <GraficoGlicoseHbA1c />}
      </div>
    </Container>
  );
};

export default Dashboard;
