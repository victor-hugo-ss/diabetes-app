const Dashboard = require("../models/dashboardModel");

// Contagem de pacientes por sexo
exports.contarPacientesPorSexo = (req, res) => {
    Dashboard.contarPacientesPorSexo((err, results) => {
        if (err) {
            console.error(" Erro ao contar pacientes por sexo:", err);
            return res.status(500).json({ error: "Erro ao contar pacientes por sexo", details: err });
        }
        res.status(200).json(results);
    });
};

// Contagem de diagnósticos (Diabético x Não Diabético)
exports.contarDiagnosticos = (req, res) => {
    Dashboard.contarDiagnosticos((err, results) => {
        if (err) {
            console.error(" Erro ao contar diagnósticos:", err);
            return res.status(500).json({ error: "Erro ao contar diagnósticos", details: err });
        }
        res.status(200).json(results);
    });
};

// Distribuição de pacientes por faixa etária
exports.distribuicaoPorFaixaEtaria = (req, res) => {
    Dashboard.distribuicaoPorFaixaEtaria((err, results) => {
        if (err) {
            console.error(" Erro na distribuição por faixa etária:", err);
            return res.status(500).json({ error: "Erro na distribuição por faixa etária", details: err });
        }
        res.status(200).json(results);
    });
};

// Correlação entre Hipertensão, Doença Cardíaca e Diabetes
exports.correlacaoDoencas = (req, res) => {
    Dashboard.correlacaoDoencas((err, results) => {
        if (err) {
            console.error(" Erro ao calcular a correlação entre doenças:", err);
            return res.status(500).json({ error: "Erro na correlação entre doenças", details: err });
        }
        res.status(200).json(results);
    });
};

// Média de glicose e HbA1c por diagnóstico
exports.mediaGlicoseHbA1c = (req, res) => {
    Dashboard.mediaGlicoseHbA1c((err, results) => {
        if (err) {
            console.error(" Erro ao calcular médias:", err);
            return res.status(500).json({ error: "Erro ao calcular médias", details: err });
        }
        res.status(200).json(results);
    });
};
