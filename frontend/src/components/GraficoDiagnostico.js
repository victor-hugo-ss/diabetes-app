import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import api from "../api";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

// 📌 Registrando componentes necessários para o gráfico
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const GraficoDiagnostico = () => {
  const [dados, setDados] = useState([]);

  useEffect(() => {
    api.get("/dashboard/diagnosticos")
      .then((response) => {
        setDados(response.data);
      })
      .catch((error) => {
        console.error("❌ Erro ao carregar os dados do gráfico:", error);
      });
  }, []);

  const data = {
    labels: dados.map((item) => item.diagnostico),
    datasets: [
      {
        label: "Quantidade de Pacientes",
        data: dados.map((item) => item.total),
        backgroundColor: ["#FF5733", "#28A745"],
        borderColor: "#333",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: "Distribuição de Diagnósticos (Alto Risco x Baixo Risco)",
        font: {
          size: 16
        }
      },
      legend: { display : false },
    },

    scales: {
      y: {
        beginAtZero: true,
        grace: '10%',
      }
    }
  };

  return (
    <div style={{ width: "100%", maxWidth: "600px",height: "400px", margin: "0 auto" }}>
      <Bar data={data} options={options} />
    </div>
  );
};

export default GraficoDiagnostico;
