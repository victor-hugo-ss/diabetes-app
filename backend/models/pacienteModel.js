const db = require("../database");

const Paciente = {
    criar: (dados, callback) => {
        console.log(" Salvando paciente no banco de dados:", dados);

        const sql = `INSERT INTO pacientes 
                     (nome, idade, sexo, hipertensao, doenca_cardiaca, indice_massa_corporal, nivel_HbA1c, nivel_glicose_sangue, smoking_history) 
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

        db.query(sql, [
            dados.nome,
            dados.idade,
            dados.sexo,
            dados.hipertensao,
            dados.doenca_cardiaca,
            dados.indice_massa_corporal,
            dados.nivel_HbA1c,
            dados.nivel_glicose_sangue,
            dados.smoking_history
        ], callback);
    },

    // Buscar paciente por ID (já retorna com diagnóstico)
    buscarPorId: (id, callback) => {
        const query = "SELECT * FROM vw_paciente_diagnostico WHERE paciente_id = ?";
        db.query(query, [id], (err, results) => {
            if (err) return callback(err, null);
            if (results.length === 0) return callback(null, null);
            return callback(null, results[0]); // Retorna o primeiro resultado
        });
    },

        // Buscar paciente por Nome usando FULLTEXT SEARCH
    buscarPorNome: (nome, callback) => {
        const query = `
            SELECT * FROM vw_paciente_diagnostico 
            WHERE MATCH(nome) AGAINST(? IN BOOLEAN MODE)
        `;

        db.query(query, [nome], (err, results) => {
            if (err) return callback(err, null);
            return callback(null, results);
        });
    },

    // Deletar paciente e diagnóstico
    deletar: (id, callback) => {
        // Primeiro, exclui o diagnóstico relacionado ao paciente
        const queryDeletarDiagnostico = "DELETE FROM diagnosticos WHERE paciente_id = ?";
        db.query(queryDeletarDiagnostico, [id], (err) => {
            if (err) return callback(err, null);

            // Depois, exclui o paciente
            const queryDeletarPaciente = "DELETE FROM pacientes WHERE id = ?";
            db.query(queryDeletarPaciente, [id], (err, result) => {
                if (err) return callback(err, null);
                return callback(null, result);
            });
        });
    }
};

module.exports = Paciente;
