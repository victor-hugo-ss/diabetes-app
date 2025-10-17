const express = require("express");
const dashboardController = require("../controllers/dashboardController");

const router = express.Router();

// Contagem de pacientes por sexo
router.get("/pacientes-por-sexo", dashboardController.contarPacientesPorSexo);

// Contagem de diagnósticos (Diabético x Não Diabético)
router.get("/diagnosticos", dashboardController.contarDiagnosticos);

// Distribuição por faixa etária
router.get("/faixa-etaria", dashboardController.distribuicaoPorFaixaEtaria);

// Correlação entre Hipertensão, Doença Cardíaca e Diabetes
router.get("/correlacao-doencas", dashboardController.correlacaoDoencas);

// Média de glicose e HbA1c por diagnóstico
router.get("/media-glicose-hba1c", dashboardController.mediaGlicoseHbA1c);

module.exports = router;
