import React from "react";
import { Link } from "react-router-dom";
import { Container, Button } from "react-bootstrap";
import "../styles/Home.css";

const Home = () => {
  return (
    <Container className="text-center home-container">
      <h1 className="home-title">Bem-vindo ao Diagnóstico de Diabetes 🩺</h1>
      <p className="home-text">
        Utilize este sistema para cadastrar pacientes, consultar diagnósticos e visualizar dados clínicos.
      </p>
      <Button variant="primary" as={Link} to="/pacientes">Ver Pacientes</Button>
    </Container>
  );
};

export default Home;
