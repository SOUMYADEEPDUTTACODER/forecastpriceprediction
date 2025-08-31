import React from "react";

const StockSelector = ({ selected, setSelected }) => {
  const options = ["AAPL", "MSFT", "GOOG", "AMZN", "TSLA"];

  return (
    <div className="p-4">
      <label className="text-lg font-semibold">Select Stock: </label>
      <select
        className="ml-2 p-2 rounded border shadow"
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
      >
        {options.map((ticker) => (
          <option key={ticker} value={ticker}>{ticker}</option>
        ))}
      </select>
    </div>
  );
};

export default StockSelector;
