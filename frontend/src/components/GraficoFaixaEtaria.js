import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import api from "../api";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

// 📌 Registrar os componentes do gráfico
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const GraficoFaixaEtaria = () => {
  const [dados, setDados] = useState([]);

  useEffect(() => {
    api.get("/dashboard/faixa-etaria")
      .then((response) => setDados(response.data))
      .catch((error) => console.error("❌ Erro ao carregar os dados do gráfico:", error));
  }, []);

  // 👉 Garante ordem fixa no front (caso o backend não ordene)
  const ordem = ["0-18", "19-35", "36-50", "51-65", "66+"];
  const dadosOrdenados = [...dados].sort(
    (a, b) => ordem.indexOf(a.faixa_etaria) - ordem.indexOf(b.faixa_etaria)
  );

  const data = {
    labels: dadosOrdenados.map((item) => item.faixa_etaria),
    datasets: [
      {
        label: "Quantidade de Pacientes",  // 🔹 vai aparecer na legenda
        data: dadosOrdenados.map((item) => item.total),
        backgroundColor: "#3498db", // Azul
        borderColor: "#2980b9",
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
        text: "Distribuição de Pacientes por Faixa Etária",
        font: { size: 16 }
      },
      legend: {
        display: false,   
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y}`, // mostra label + valor
        }
      }
    },
    scales: {
      x: {
        title: { display: true, text: "Faixa Etária" },
        ticks: { maxRotation: 0, minRotation: 0 },
      },
      y: {
        title: { display: true, text: "Quantidade" },
        beginAtZero: true,
        grace: '10%',
      },
    },
  };

  return (
    <div style={{ width: "100%", maxWidth: 700, height: 400, margin: "0 auto" }}>
      <Bar data={data} options={options} />
    </div>
  );
};

export default GraficoFaixaEtaria;
