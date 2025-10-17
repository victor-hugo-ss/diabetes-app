import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import api from "../api";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const GraficoSexo = () => {
  const [dados, setDados] = useState([]);

  useEffect(() => {
    api.get("/dashboard/pacientes-por-sexo")
      .then((response) => setDados(response.data))
      .catch((error) => console.error("❌ Erro ao carregar os dados do gráfico:", error));
  }, []);

  // Ordem fixa e mapeamentos
  const ordem = ["Male", "Female"];
  const labelPT = { Male: "Masculino", Female: "Feminino"};
  const corPorSexo = { Male: "#3498db", Female: "#e74c3c"};

  // Transforma resposta em {sexo: total}
  const contagem = dados.reduce((acc, item) => {
    acc[item.sexo] = item.total;
    return acc;
  }, {});

  const labels = ordem.map((k) => labelPT[k]);
  const valores = ordem.map((k) => contagem[k] ?? 0);
  const cores = ordem.map((k) => corPorSexo[k]);
  const total = valores.reduce((s, v) => s + v, 0);

  const data = {
    labels,
    datasets: [
      {
        label: "Quantidade de Pacientes",
        data: valores,
        backgroundColor: cores,
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: "Distribuição de Pacientes por Sexo",
        font: { size: 16 }
      },
      legend: { position: "bottom" },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const qtd = ctx.parsed;
            const pct = total ? ((qtd / total) * 100).toFixed(1) : 0;
            return `${ctx.label}: ${qtd} (${pct}%)`;
          }
        }
      }
    }
  };

  return (
    <div style={{ width: "100%", maxWidth: 480, height: 360, margin: "0 auto" }}>
      <Pie data={data} options={options} />
    </div>
  );
};

export default GraficoSexo;
