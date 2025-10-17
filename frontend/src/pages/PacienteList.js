import React, { useEffect, useState } from "react";
import { Table, Button, Container, Form, Row, Col, Pagination } from "react-bootstrap";
import api, { buscarPacientePorNome } from "../api";
import "../styles/PacienteList.css";

const PacienteList = () => {
  const [pacientes, setPacientes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pacientesPorPagina = 10; // Exibir 10 por página

  useEffect(() => {
    fetchPacientes();
  }, []);

  const fetchPacientes = async () => {
    try {
      const response = await api.get("/diagnosticos");
      setPacientes(response.data);
    } catch (error) {
      console.error("❌ Erro ao buscar pacientes:", error);
    }
  };

  const handleSearch = async (event) => {
    const nome = event.target.value;
    setSearchTerm(nome);

    if (nome.trim() === "") {
      fetchPacientes();
      return;
    }

    try {
      const response = await buscarPacientePorNome(nome);
      setPacientes(response.data);
      setCurrentPage(1);
    } catch (error) {
      console.error("❌ Erro ao buscar paciente por nome:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Tem certeza que deseja excluir este paciente?")) {
      try {
        await api.delete(`/pacientes/${id}`);
        setPacientes(pacientes.filter((paciente) => paciente.paciente_id !== id));
      } catch (error) {
        console.error("❌ Erro ao excluir paciente:", error);
      }
    }
  };

  // 📌 Lógica para paginar os pacientes
  const indexOfLastPaciente = currentPage * pacientesPorPagina;
  const indexOfFirstPaciente = indexOfLastPaciente - pacientesPorPagina;
  const pacientesExibidos = pacientes.slice(indexOfFirstPaciente, indexOfLastPaciente);

  // 📌 Trocar página
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <Container className="paciente-list-container">
      <h2 className="text-center titulo-lista">📋 Lista de Pacientes</h2>

      <Row className="justify-content-center mb-3">
        <Col xs={12} md={6}>
          <Form.Control
            type="text"
            placeholder="🔍 Pesquisar paciente pelo nome..."
            className="search-bar"
            value={searchTerm}
            onChange={handleSearch}
          />
        </Col>
      </Row>

      <div className="table-responsive">
        <Table striped bordered hover responsive className="custom-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Idade</th>
              <th>Sexo</th>
              <th>Diagnóstico</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {pacientesExibidos.length > 0 ? (
              pacientesExibidos.map((paciente) => (
                <tr key={paciente.paciente_id}>
                  <td>{paciente.paciente_id}</td>
                  <td className="paciente-nome">{paciente.nome}</td>
                  <td>{paciente.idade}</td>
                  <td>{paciente.sexo === "Male" ? "Masculino" : paciente.sexo === "Female" ? "Feminino" : "Outros"}</td>
                  <td>
                    <span
                      className={`badge badge-${paciente.diagnostico === "Alto Risco" ? "danger" : "success"}`}
                    >
                      {paciente.diagnostico}
                    </span>
                  </td>
                  <td>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      className="btn-excluir"
                      onClick={() => handleDelete(paciente.paciente_id)}
                    >
                      ❌
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  Nenhum paciente encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>

      {/* 📌 PAGINAÇÃO */}
      <Pagination className="justify-content-center">
        {Array.from({ length: Math.ceil(pacientes.length / pacientesPorPagina) }, (_, index) => (
          <Pagination.Item
            key={index + 1}
            active={index + 1 === currentPage}
            onClick={() => paginate(index + 1)}
          >
            {index + 1}
          </Pagination.Item>
        ))}
      </Pagination>
    </Container>
  );
};

export default PacienteList;
