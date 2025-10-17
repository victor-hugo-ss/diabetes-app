const db = require("../database");

// Função para listar todos os diagnósticos e os dados dos pacientes
exports.listarDiagnosticos = (req, res) => {
    const query = `
        SELECT p.id AS paciente_id, p.nome, p.idade, p.sexo, p.hipertensao, p.doenca_cardiaca, 
               p.indice_massa_corporal, p.nivel_HbA1c, p.nivel_glicose_sangue, 
               d.resultado AS diagnostico, d.data_diagnostico
        FROM pacientes p
        LEFT JOIN diagnosticos d ON p.id = d.paciente_id
        ORDER BY d.data_diagnostico DESC;
    `;

    db.query(query, (err, results) => {
        if (err) {
            console.error(" Erro ao buscar diagnósticos:", err);
            return res.status(500).json({ error: "Erro ao buscar diagnósticos", details: err });
        }
        res.status(200).json(results);
    });
};
