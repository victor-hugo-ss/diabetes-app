const express = require("express");
const diagnosticoController = require("../controllers/diagnosticoController");

const router = express.Router();

// Rota para listar todos os diagnósticos e os dados dos pacientes
router.get("/diagnosticos", diagnosticoController.listarDiagnosticos);

module.exports = router;
