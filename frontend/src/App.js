import React, { useEffect, useState } from "react";
import StockSelector from "./components/StockSelector";
import Dashboard from "./components/Dashboard";

function App() {
  const [ticker, setTicker] = useState("AAPL");
  const [forecastData, setForecastData] = useState(null);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const res = await fetch(
          `http://127.0.0.1:5000/forecast?ticker=${ticker}&horizon=10`
        );
        const data = await res.json();
        setForecastData(data);
      } catch (error) {
        console.error("Error fetching forecast:", error);
      }
    };

    fetchForecast();
  }, [ticker]); // refetch when ticker changes

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 text-center text-2xl font-bold shadow">
        📈 Stock Forecast Dashboard
      </header>

      {/* Main Content */}
      <div className="container">
        <div className="card">
          <main className="container mx-auto p-4">
            {/* Stock Selector */}
            <div className="mb-6">
              <StockSelector selected={ticker} setSelected={setTicker} />
            </div>

            {/* Dashboard */}
            <Dashboard forecastData={forecastData} />
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
