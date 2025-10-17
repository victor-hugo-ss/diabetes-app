import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import "../styles/Navbar.css"; 

const NavigationBar = () => {
  return (
    <Navbar expand="lg" bg="primary" variant="dark" className="custom-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/">Diagnóstico Diabetes</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Início</Nav.Link>
            <Nav.Link as={Link} to="/pacientes">Pacientes</Nav.Link>
            <Nav.Link as={Link} to="/cadastrar">Cadastrar Paciente</Nav.Link>
            <Nav.Link as={Link} to="/diagnostico">Diagnóstico</Nav.Link>
            <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
