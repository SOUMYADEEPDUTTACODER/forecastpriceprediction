import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

// ✅ Register all necessary Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const ForecastChart = ({ data }) => {
  if (!data) return <p className="text-center">Loading...</p>;

  const actualLength = data.actual.length;
  const forecastStartIdx = actualLength - 1; // last actual point

  const chartData = {
    labels: data.dates,
    datasets: [
      {
        label: "Actual Price",
        data: data.actual,
        borderColor: "rgba(75,192,192,1)",
        fill: false,
        tension: 0.2, // smoother curve
      },
      {
        label: "Forecast",
        data: [
          ...Array(forecastStartIdx).fill(null), // keep same length
          data.actual.at(-1), // connect forecast to last actual
          ...data.forecast,
        ],
        borderColor: "rgba(255,99,132,1)",
        borderDash: [6, 4],
        fill: false,
        tension: 0.2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // ✅ helps resizing without canvas conflicts
    plugins: {
      legend: { position: "top" },
      tooltip: {
        mode: "index",
        intersect: false,
      },
    },
    interaction: {
      mode: "nearest",
      axis: "x",
      intersect: false,
    },
    scales: {
      x: { title: { display: true, text: "Date" } },
      y: { title: { display: true, text: "Stock Price (USD)" } },
    },
  };

  return (
    <div className="p-6 shadow-lg rounded-lg bg-white h-[500px]">
      {/* ✅ redraw=true prevents canvas reuse error */}
      <Line data={chartData} options={options} redraw={true} />
    </div>
  );
};

export default ForecastChart;
