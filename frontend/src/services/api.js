import axios from "axios";

// Base API configuration
const API = axios.create({ baseURL: "http://127.0.0.1:5000" });

// Forecast API call
export const fetchForecast = ({ ticker, horizon = 5 }) => {
  return API.get("/forecast", {
    params: { ticker, horizon },
  });
};
