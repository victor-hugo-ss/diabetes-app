import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import api from "../api";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

// 📌 Registrar os componentes do gráfico
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const GraficoCorrelacao = () => {
  const [dados, setDados] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/dashboard/correlacao-doencas");
        console.log("📊 Dados recebidos para correlação:", response.data);
        setDados(response.data);
      } catch (error) {
        console.error("❌ Erro ao buscar dados de correlação:", error);
      }
    };

    fetchData();
  }, []);

  // 🚨 Verifica se há dados antes de renderizar o gráfico
  if (!dados.length) {
    return <p className="text-center mt-3">🔍 Carregando dados de correlação...</p>;
  }

  // 📌 Organizar os dados para o gráfico (agora por Alto/Baixo Risco)
  const totais = {
    altoRisco: { hipertensao: 0, doenca_cardiaca: 0 },
    baixoRisco: { hipertensao: 0, doenca_cardiaca: 0 },
  };

  dados.forEach((item) => {
    if (item.diagnostico === "Alto Risco") {
      totais.altoRisco.hipertensao += item.hipertensao * item.total;
      totais.altoRisco.doenca_cardiaca += item.doenca_cardiaca * item.total;
    } else {
      // Qualquer outro rótulo é tratado como Baixo Risco
      totais.baixoRisco.hipertensao += item.hipertensao * item.total;
      totais.baixoRisco.doenca_cardiaca += item.doenca_cardiaca * item.total;
    }
  });

  const chartData = {
    labels: ["Hipertensão", "Doença Cardíaca"],
    datasets: [
      {
        label: "Alto Risco",
        data: [totais.altoRisco.hipertensao, totais.altoRisco.doenca_cardiaca],
        backgroundColor: ["#E74C3C", "#E74C3C"], // Vermelho
        borderColor: "#C0392B",
        borderWidth: 1,
      },
      {
        label: "Baixo Risco",
        data: [totais.baixoRisco.hipertensao, totais.baixoRisco.doenca_cardiaca],
        backgroundColor: ["#2ECC71", "#2ECC71"], // Verde
        borderColor: "#27AE60",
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
        text: "Correlação: Hipertensão e Doença Cardíaca vs. Risco",
        font: {
          size: 16
        }
      },
      legend: {
        position: "top",
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Condição Médica",
        },
      },
      y: {
        title: {
          display: true,
          text: "Número de Pacientes",
        },
        beginAtZero: true,
        grace: '10%',
      },
    },
  };

  return (
    <div style={{ width: "100%", height: "400px" }}>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default GraficoCorrelacao;
