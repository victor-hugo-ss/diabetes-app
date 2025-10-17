const db = require("../database");

const Dashboard = {
    // Contagem de pacientes por sexo
    contarPacientesPorSexo: (callback) => {
    const query = `
        SELECT sexo, COUNT(*) AS total
        FROM pacientes
        GROUP BY sexo
        ORDER BY FIELD(sexo, 'Male', 'Female');
    `;
    db.query(query, callback);
    },

    // Contagem de diagnósticos (Diabético x Não Diabético)
    contarDiagnosticos: (callback) => {
        const query = `
            SELECT resultado AS diagnostico, COUNT(*) AS total
            FROM diagnosticos
            GROUP BY resultado
            ORDER BY FIELD(resultado, 'Alto Risco', 'Baixo Risco');
        `;
        db.query(query, callback);
    },

    // Distribuição de pacientes por faixa etária
    distribuicaoPorFaixaEtaria: (callback) => {
    const query = `
        SELECT 
        CASE 
            WHEN idade BETWEEN 0 AND 18 THEN '0-18'
            WHEN idade BETWEEN 19 AND 35 THEN '19-35'
            WHEN idade BETWEEN 36 AND 50 THEN '36-50'
            WHEN idade BETWEEN 51 AND 65 THEN '51-65'
            ELSE '66+'
        END AS faixa_etaria,
        COUNT(*) AS total
        FROM pacientes 
        GROUP BY faixa_etaria
        ORDER BY FIELD(faixa_etaria, '0-18','19-35','36-50','51-65','66+');
    `;
    db.query(query, callback);
    },

    // Correlação entre Hipertensão, Doença Cardíaca e Diabetes
    correlacaoDoencas: (callback) => {
        const query = `
            SELECT 
                hipertensao, 
                doenca_cardiaca, 
                resultado AS diagnostico,
                COUNT(*) AS total 
            FROM pacientes 
            JOIN diagnosticos ON pacientes.id = diagnosticos.paciente_id
            GROUP BY hipertensao, doenca_cardiaca, diagnostico`;
        db.query(query, callback);
    },

    // Média de glicose e HbA1c por diagnóstico
    mediaGlicoseHbA1c: (callback) => {
        const query = `
            SELECT 
                resultado AS diagnostico,
                AVG(nivel_glicose_sangue) AS media_glicose,
                AVG(nivel_HbA1c) AS media_HbA1c
            FROM pacientes 
            JOIN diagnosticos ON pacientes.id = diagnosticos.paciente_id
            GROUP BY resultado
            ORDER BY FIELD(resultado, 'Alto Risco', 'Baixo Risco')`;
        db.query(query, callback);
    }
};

module.exports = Dashboard;
