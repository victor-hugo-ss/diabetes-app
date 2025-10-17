import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

// 📌 Buscar todos os diagnósticos
export const fetchDiagnosticos = () => api.get("/diagnosticos");

// 📌 Deletar paciente por ID
export const deletarPaciente = (id) => api.delete(`/pacientes/${id}`);

// 📌 Buscar paciente pelo nome
export const buscarPacientePorNome = (nome) => api.get(`/pacientes/nome/${nome}`);

// 📌 Cadastrar um novo paciente
export const cadastrarPaciente = (paciente) => api.post("/pacientes", paciente);

export default api;
