import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import api from "../api";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

// 📌 Registrar os componentes do gráfico
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const GraficoGlicoseHbA1c = () => {
  const [dados, setDados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/dashboard/media-glicose-hba1c");
        console.log("📊 Dados recebidos para glicose & HbA1c:", response.data);
        setDados(response.data);
      } catch (error) {
        console.error("❌ Erro ao buscar dados de glicose & HbA1c:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 🚨 Se os dados ainda não foram carregados
  if (loading) {
    return <p className="text-center mt-3">🔍 Carregando dados de glicose & HbA1c...</p>;
  }

  // 🚨 Se os dados vieram vazios ou não existem
  if (!dados || dados.length === 0) {
    return <p className="text-center mt-3 text-danger">⚠️ Nenhum dado disponível para exibição.</p>;
  }

  // 🔁 Alinhar com o backend/banco: "Alto Risco" e "Baixo Risco"
  const mediaAltoRisco  = dados.find((d) => d.diagnostico === "Alto Risco");
  const mediaBaixoRisco = dados.find((d) => d.diagnostico === "Baixo Risco");

  console.log("🔍 Média Alto Risco:", mediaAltoRisco);
  console.log("🔍 Média Baixo Risco:", mediaBaixoRisco);

  // Valores numéricos (com fallback 0)
  const mediaGlicoseAlto  = mediaAltoRisco?.media_glicose ? parseFloat(mediaAltoRisco.media_glicose) : 0;
  const mediaGlicoseBaixo = mediaBaixoRisco?.media_glicose ? parseFloat(mediaBaixoRisco.media_glicose) : 0;

  const mediaHbA1cAlto  = mediaAltoRisco?.media_HbA1c ? parseFloat(mediaAltoRisco.media_HbA1c) : 0;
  const mediaHbA1cBaixo = mediaBaixoRisco?.media_HbA1c ? parseFloat(mediaBaixoRisco.media_HbA1c) : 0;

  const chartData = {
    labels: ["Alto Risco", "Baixo Risco"],
    datasets: [
      {
        label: "Média de Glicose (mg/dL)",
        data: [mediaGlicoseAlto, mediaGlicoseBaixo],
        backgroundColor: ["#3498db", "#3498db"],
        borderColor: "#2980b9",
        borderWidth: 1,
      },
      {
        label: "Média de HbA1c (%)",
        data: [mediaHbA1cAlto, mediaHbA1cBaixo],
        backgroundColor: ["#e74c3c", "#e74c3c"],
        borderColor: "#c0392b",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        top: 20,
        bottom: 20
      }
    },
    plugins: {
      title: {
        display: true,
        text: "Média de Glicose e HbA1c por Diagnóstico",
        font: { size: 16 }
      },
      legend: { position: "top" },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const v = ctx.parsed.y;
            return ctx.dataset.label.includes("HbA1c")
              ? `${ctx.dataset.label}: ${v?.toFixed?.(1) ?? v}%`
              : `${ctx.dataset.label}: ${v?.toFixed?.(1) ?? v} mg/dL`;
          }
        }
      }
    },
    scales: {
      x: {
        title: { display: true, text: "Diagnóstico" },
        ticks: { maxRotation: 0, minRotation: 0 },
      },
      y: {
        title: { display: true, text: "Média dos Níveis" },
        beginAtZero: true,
        grace: "10%",  
      },
    },
  };

  return (
    <div style={{ width: "100%", maxWidth: 720, height: 420, margin: "0 auto" }}>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default GraficoGlicoseHbA1c;
