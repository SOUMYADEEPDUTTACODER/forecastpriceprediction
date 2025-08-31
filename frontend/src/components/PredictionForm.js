import React, { useState } from "react";

const PredictionForm = ({ ticker = "AAPL" }) => {
  const [date, setDate] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, ticker }),
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="p-6 bg-white shadow-md rounded-xl mt-6">
      <h2 className="text-xl font-bold mb-4">Predict Stock Price</h2>
      <form onSubmit={handleSubmit} className="flex gap-4 items-center">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Predict
        </button>
      </form>

      {result && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
          <p>
            📅 <b>Date:</b> {result.date || "N/A"}
          </p>
          <p>
            💰 <b>Predicted Price:</b>{" "}
            {typeof result.predicted_price === "number"
              ? `$${result.predicted_price.toFixed(2)}`
              : "N/A"}
          </p>
          <p>
            🎯 <b>Confidence Score:</b>{" "}
            {result.confidence !== undefined ? `${result.confidence}%` : "N/A"}
          </p>
          <p>
            📈 <b>Forecast:</b>{" "}
            {result.forecast && Array.isArray(result.forecast) && result.forecast.length > 0
              ? result.forecast.map((value, index) => (
                  <span key={index}>
                    {typeof value === "number" ? Number(value).toFixed(2) : "N/A"}
                    {index < result.forecast.length - 1 && ", "}
                  </span>
                ))
              : "N/A"}
          </p>
          <p>
            📊 <b>Next Day Forecast:</b>{" "}
            {result.forecastData &&
            Array.isArray(result.forecastData.forecast) &&
            result.forecastData.forecast.length > 0 &&
            typeof result.forecastData.forecast[0] === "number"
              ? <span>{Number(result.forecastData.forecast[0]).toFixed(2)}</span>
              : <span>N/A</span>
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default PredictionForm;
