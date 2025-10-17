const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const pacientesRoutes = require("./routes/pacientes");
const diagnosticoRoutes = require("./routes/diagnostico"); // 🔹 Importando a rota de diagnóstico
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Definição das Rotas
app.use("/api", pacientesRoutes);
app.use("/api", diagnosticoRoutes); // 🔹 Adicionando a nova rota
app.use("/api/dashboard", dashboardRoutes);

// Rota principal para verificar se o servidor está rodando
app.get("/", (req, res) => {
    res.send(" Backend do DiabetesApp está rodando!");
});

// Iniciando o Servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(` Servidor rodando na porta ${PORT}`);
});
