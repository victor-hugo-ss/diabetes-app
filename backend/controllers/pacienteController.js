const db = require("../database"); // Importando a instância do banco de dados
const axios = require("axios");    // Para chamar o serviço de ML
const Paciente = require("../models/pacienteModel");

exports.criarPaciente = (req, res) => {
    console.log(" Requisição recebida no controlador:", req.body); // Log para depuração

    const paciente = req.body;

    // Validação dos dados recebidos (mínimo necessário para cadastro)
    if (!paciente.nome || !paciente.idade || !paciente.sexo || !paciente.nivel_HbA1c) {
        return res.status(400).json({ error: "Dados incompletos! Verifique os campos obrigatórios." });
    }

    // Agora o front já envia "Male" ou "Female" diretamente:
    const sexoConvertido = paciente.sexo; // mantém o valor recebido

    // Salvar paciente no banco de dados
    Paciente.criar({ ...paciente, sexo: sexoConvertido }, async (err, result) => {
        if (err) {
            console.error(" Erro ao cadastrar paciente:", err);
            return res.status(500).json({ error: "Erro ao cadastrar paciente no banco de dados" });
        }

        const paciente_id = result.insertId;
        console.log(" Paciente cadastrado com sucesso! ID:", paciente_id);

        // Enviar os dados do paciente para o modelo de Machine Learning
        try {
            const respostaML = await axios.post("http://127.0.0.1:5000/predict", {
                paciente_id,
                age: paciente.idade,
                hypertension: paciente.hipertensao,
                heart_disease: paciente.doenca_cardiaca,
                bmi: paciente.indice_massa_corporal,
                HbA1c_level: paciente.nivel_HbA1c,
                blood_glucose_level: paciente.nivel_glicose_sangue,
                gender: sexoConvertido,
                smoking_history: paciente.smoking_history
            });

            // Ler retorno no formato atual da sua API Flask: { qtd, resultados: [ { diagnostico, predicao, prob_diabetes, input } ] }
            const item = respostaML.data?.resultados?.[0];
            const diagnostico = item?.diagnostico;     // "Diabético" | "Não Diabético"
            const predicao = item?.predicao;           // 0 | 1
            const prob_diabetes = item?.prob_diabetes; // número (arredondado no Flask)

            if (!diagnostico) {
                return res.status(502).json({
                    error: "Resposta inesperada do serviço de ML",
                    detalhe: respostaML.data
                });
            }

            // Salvar o diagnóstico automaticamente no banco de dados
            const diagnosticoQuery = "INSERT INTO diagnosticos (paciente_id, resultado) VALUES (?, ?)";
            db.query(diagnosticoQuery, [paciente_id, diagnostico], (err) => {
                if (err) {
                    console.error(" Erro ao salvar diagnóstico:", err);
                    return res.status(500).json({ error: "Erro ao salvar diagnóstico", details: err });
                }
                console.log(" Diagnóstico salvo automaticamente no banco!");

                // Resposta ao cliente inclui o retorno do ML para rastreabilidade
                return res.status(201).json({
                    message: "Paciente cadastrado com diagnóstico!",
                    paciente_id,
                    diagnostico,
                    predicao,
                    prob_diabetes,
                    ml_response: respostaML.data
                });
            });
        } catch (error) {
            console.error(" Erro ao chamar API de diagnóstico:", error.message);
            return res.status(500).json({ error: "Erro ao obter diagnóstico do modelo de Machine Learning" });
        }
    });
};

// Buscar um paciente pelo ID (já retorna com diagnóstico)
exports.buscarPacientePorId = (req, res) => {
    const pacienteId = req.params.id;

    Paciente.buscarPorId(pacienteId, (err, paciente) => {
        if (err) return res.status(500).json({ error: "Erro ao buscar paciente", details: err });
        if (!paciente) return res.status(404).json({ message: "Paciente não encontrado" });

        return res.status(200).json(paciente);
    });
};

exports.buscarPacientePorNome = (req, res) => {
    const nome = req.params.nome; // Nome vindo da URL

    if (!nome) {
        return res.status(400).json({ error: "Nome é obrigatório para a busca!" });
    }

    Paciente.buscarPorNome(nome, (err, pacientes) => {
        if (err) {
            console.error(" Erro ao buscar pacientes:", err);
            return res.status(500).json({ error: "Erro ao buscar pacientes", details: err });
        }

        if (pacientes.length === 0) {
            return res.status(404).json({ message: "Paciente não encontrado!" });
        }

        return res.status(200).json(pacientes);
    });
};

// Deletar um paciente e seu diagnóstico
exports.deletarPaciente = (req, res) => {
    const pacienteId = req.params.id;

    if (!pacienteId) {
        return res.status(400).json({ error: "O ID do paciente é obrigatório!" });
    }

    // Deletar o diagnóstico primeiro (Chave Estrangeira)
    const queryDeletarDiagnostico = "DELETE FROM diagnosticos WHERE paciente_id = ?";
    db.query(queryDeletarDiagnostico, [pacienteId], (err) => {
        if (err) {
            console.error(" Erro ao deletar diagnóstico:", err);
            return res.status(500).json({ error: "Erro ao deletar diagnóstico", details: err });
        }

        // Agora deletar o paciente
        Paciente.deletar(pacienteId, (err, result) => {
            if (err) {
                console.error(" Erro ao deletar paciente:", err);
                return res.status(500).json({ error: "Erro ao deletar paciente", details: err });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Paciente não encontrado!" });
            }

            console.log(" Paciente e diagnóstico deletados com sucesso!");
            return res.status(200).json({ message: "Paciente e diagnóstico deletados com sucesso!" });
        });
    });
};
