import React, { useState } from "react";
import ForecastChart from "./ForecastChart";
import PredictionForm from "./PredictionForm";

const Dashboard = ({ forecastData }) => {
  const [tab, setTab] = useState("forecast");

  return (
    <div className="p-6">
      {/* Tab Navigation */}
      <div className="flex gap-4 mb-6">
        {["forecast", "predict", "metrics"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg ${
              tab === t ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>
        {tab === "forecast" && <ForecastChart data={forecastData} />}
        {tab === "predict" && <PredictionForm ticker={forecastData?.ticker || "AAPL"} />}
        {tab === "metrics" && (
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Model Performance</h2>
            <ul className="list-disc ml-6">
              <li>RMSE: 4.32</li>
              <li>MAE: 3.21</li>
              <li>R² Score: 0.87</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
