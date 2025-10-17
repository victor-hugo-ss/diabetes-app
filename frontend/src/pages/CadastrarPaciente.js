import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { Container, Form, Button, Card, Row, Col } from "react-bootstrap";

const CadastrarPaciente = () => {
  const navigate = useNavigate();
  const [paciente, setPaciente] = useState({
    nome: "",
    idade: "",
    sexo: "",
    hipertensao: false,
    doenca_cardiaca: false,
    indice_massa_corporal: "",
    nivel_HbA1c: "",
    nivel_glicose_sangue: "",
    smoking_history: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPaciente({ ...paciente, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/pacientes", {
        ...paciente,
        hipertensao: paciente.hipertensao ? 1 : 0,
        doenca_cardiaca: paciente.doenca_cardiaca ? 1 : 0,
      });
      alert("✅ Paciente cadastrado com sucesso!");
      navigate("/pacientes");
    } catch (error) {
      console.error("❌ Erro ao cadastrar paciente:", error);
      alert("Erro ao cadastrar paciente.");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center mt-4">
      <Card className="shadow-lg p-4" style={{ maxWidth: "600px", width: "100%", borderRadius: "12px", border: "none" }}>
        <Card.Body>
          <h3 className="text-center mb-4 text-primary fw-bold">Cadastrar Paciente</h3>
          <Form onSubmit={handleSubmit} className="needs-validation">

            {/* Nome e Idade */}
            <Row className="mb-3">
              <Col md={8}>
                <Form.Group>
                  <Form.Label>Nome</Form.Label>
                  <Form.Control type="text" name="nome" value={paciente.nome} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Idade</Form.Label>
                  <Form.Control type="number" name="idade" value={paciente.idade} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>

            {/* Sexo */}
            <Form.Group className="mb-3">
              <Form.Label>Sexo</Form.Label>
              <Form.Select name="sexo" value={paciente.sexo} onChange={handleChange} required>
                <option value="" disabled>Selecione o sexo</option>
                <option value="Male">Masculino</option>
                <option value="Female">Feminino</option>
              </Form.Select>
            </Form.Group>

            {/* Checkboxes de Hipertensão e Doença Cardíaca */}
            <Row className="mb-3">
              <Col md={6}>
                <Form.Check 
                  type="checkbox" 
                  name="hipertensao" 
                  checked={paciente.hipertensao} 
                  onChange={handleChange} 
                  label="Hipertensão" 
                  className="fw-bold"
                />
              </Col>
              <Col md={6}>
                <Form.Check 
                  type="checkbox" 
                  name="doenca_cardiaca" 
                  checked={paciente.doenca_cardiaca} 
                  onChange={handleChange} 
                  label="Doença Cardíaca" 
                  className="fw-bold"
                />
              </Col>
            </Row>

            {/* IMC, HbA1c e Glicose */}
            <Row className="mb-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label>IMC</Form.Label>
                  <Form.Control type="number" step="0.1" name="indice_massa_corporal" value={paciente.indice_massa_corporal} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>HbA1c</Form.Label>
                  <Form.Control type="number" step="0.1" name="nivel_HbA1c" value={paciente.nivel_HbA1c} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Glicose</Form.Label>
                  <Form.Control type="number" step="1" name="nivel_glicose_sangue" value={paciente.nivel_glicose_sangue} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>

            {/* Histórico de Fumante */}
            {/* No info (0), current (1), ever (2), former (3), never (4) e not current (5)*/}
            <Form.Group className="mb-3">
              <Form.Label>Histórico de Fumante</Form.Label>
              <Form.Select name="smoking_history" value={paciente.smoking_history} onChange={handleChange} required>
              <option value="" disabled>Selecione</option>
              <option value="No Info">Sem informação</option>
              <option value="current">Fumante atual</option>
              <option value="ever">Já fumou</option>
              <option value="former">Ex-fumante</option>
              <option value="never">Nunca fumou</option>
              <option value="not current">Não é fumante atualmente</option>
              </Form.Select>
            </Form.Group>

            {/* Botão de cadastro */}
            <Button variant="primary" type="submit" className="w-100 mt-3 fw-bold">
              Cadastrar Paciente
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default CadastrarPaciente;
