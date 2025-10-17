const express = require("express");
const pacienteController = require("../controllers/pacienteController");

const router = express.Router();

// Buscar paciente por ID
router.get("/pacientes/:id", pacienteController.buscarPacientePorId);

// Buscar paciente por Nome usando FULLTEXT (Agora com a URL correta)
router.get("/pacientes/nome/:nome", pacienteController.buscarPacientePorNome);

// Cadastrar paciente
router.post("/pacientes", pacienteController.criarPaciente);

// Deletar paciente
router.delete("/pacientes/:id", pacienteController.deletarPaciente);

module.exports = router;
