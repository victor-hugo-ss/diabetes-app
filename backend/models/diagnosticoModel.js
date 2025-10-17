// backend/models/diagnosticoModel.js
const db = require('../database');  // Conexão com o banco de dados

module.exports = {
    // Função para salvar o diagnóstico no banco de dados
    criar: (paciente_id, resultado, callback) => {
        const query = "INSERT INTO diagnosticos (paciente_id, resultado) VALUES (?, ?)";
        db.query(query, [paciente_id, resultado], (err, result) => {
            if (err) {
                console.error(" Erro ao salvar diagnóstico:", err);
                return callback(err, null);
            }
            return callback(null, result);
        });
    }
};

