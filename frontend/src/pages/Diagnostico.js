import React, { useState } from "react";
import { Form, Button, Card, Container, Row, Col, Alert } from "react-bootstrap";
import api from "../api";

const Diagnostico = () => {
  const [nome, setNome] = useState("");
  const [dadosPaciente, setDadosPaciente] = useState(null);
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nome) {
      setMensagem("Por favor, digite um nome.");
      return;
    }

    try {
      const response = await api.get(`/pacientes/nome/${nome}`);
      if (response.data.length > 0) {
        setDadosPaciente(response.data[0]); // Pega o primeiro resultado
        setMensagem("");
      } else {
        setDadosPaciente(null);
        setMensagem("Paciente não encontrado.");
      }
    } catch (error) {
      console.error("Erro ao buscar diagnóstico:", error);
      setMensagem("Erro ao buscar paciente. Tente novamente.");
    }
  };

  return (
    <Container className="mt-4">
      <Card className="p-4 shadow-lg border-0">
        <Card.Body>
          <h3 className="text-center mb-4 text-primary fw-bold">🔍 Buscar Diagnóstico</h3>
          <Form onSubmit={handleSubmit}>
            <Row className="align-items-end">
              <Col xs={12} md={8}>
                <Form.Group>
                  <Form.Label className="fw-semibold">Nome do Paciente</Form.Label>
                  <Form.Control
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Digite o nome do paciente"
                    required
                  />
                </Form.Group>
              </Col>
              <Col xs={12} md={4}>
                <Button variant="primary" type="submit" className="w-100">
                  Buscar
                </Button>
              </Col>
            </Row>
          </Form>

          {mensagem && <Alert variant="danger" className="mt-3 text-center">{mensagem}</Alert>}

          {dadosPaciente && (
            <Card className="mt-4 shadow-sm border-0">
              <Card.Body>
                <h4 className="text-center fw-bold mb-3 text-primary">📋 Detalhes do Diagnóstico</h4>
                <Row>
                  <Col md={6}>
                    <p><strong>🆔 Nome:</strong> {dadosPaciente.nome}</p>
                    <p><strong>🎂 Idade:</strong> {dadosPaciente.idade} anos</p>
                    <p><strong>⚧ Sexo:</strong> {dadosPaciente.sexo === "Male" ? "Masculino" : dadosPaciente.sexo === "Female" ? "Feminino" : "Outros"}</p>
                    <p><strong>💉 Hipertensão:</strong> {dadosPaciente.hipertensao ? "Sim" : "Não"}</p>
                  </Col>
                  <Col md={6}>
                    <p><strong>❤️ Doença Cardíaca:</strong> {dadosPaciente.doenca_cardiaca ? "Sim" : "Não"}</p>
                    <p><strong>📊 IMC:</strong> {dadosPaciente.indice_massa_corporal}</p>
                    <p><strong>🩸 HbA1c:</strong> {dadosPaciente.nivel_HbA1c}</p>
                    <p><strong>🩺 Glicose:</strong> {dadosPaciente.nivel_glicose_sangue}</p>
                  </Col>
                </Row>
                <hr />
                <h5 className={`text-center fw-bold mt-3 ${dadosPaciente.diagnostico === "Alto Risco" ? "text-danger" : "text-success"}`}>
                  🏥 Diagnóstico: {dadosPaciente.diagnostico}
                </h5>
              </Card.Body>
            </Card>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Diagnostico;
