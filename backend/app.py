import torch
import torch.nn as nn
import numpy as np
import pandas as pd
import pickle
from flask import Flask, request, jsonify
from flask_cors import CORS
import yfinance as yf
from datetime import datetime, timedelta
import joblib 

# ----------------------------
# Define LSTM Model
# ----------------------------
class StockLSTM(nn.Module):
    def __init__(self, input_size, hidden_size=64, num_layers=2, output_size=None, forecast_horizon=5):
        super(StockLSTM, self).__init__()
        
        if output_size is None:
            output_size = input_size
        
        self.hidden_size = hidden_size
        self.num_layers = num_layers
        self.forecast_horizon = forecast_horizon
        self.output_size = output_size
        
        self.lstm = nn.LSTM(input_size, hidden_size, num_layers, batch_first=True)
        self.fc = nn.Linear(hidden_size, forecast_horizon * output_size)

    def forward(self, x):
        h0 = torch.zeros(self.num_layers, x.size(0), self.hidden_size).to(x.device)
        c0 = torch.zeros(self.num_layers, x.size(0), self.hidden_size).to(x.device)
        
        out, _ = self.lstm(x, (h0, c0))
        out = out[:, -1, :]
        out = self.fc(out)
        return out


# ----------------------------
# Flask App
# ----------------------------
app = Flask(__name__)
CORS(app)

MODEL_PATH = "./models/stock_lstm_model.pth"
SCALER_PATH = "./models/scal.pkl"

# ⚠️ Must match training config
INPUT_SIZE = 3              # (Close, Open, Volume)
FORECAST_HORIZON = 5
OUTPUT_SIZE = INPUT_SIZE

model = None

# Load scaler
scaler = joblib.load(SCALER_PATH)


def load_model():
    """Load the LSTM model with trained weights"""
    global model
    model = StockLSTM(
        input_size=INPUT_SIZE,
        hidden_size=64,
        num_layers=2,
        output_size=OUTPUT_SIZE,
        forecast_horizon=FORECAST_HORIZON
    )
    model.load_state_dict(torch.load(MODEL_PATH, map_location=torch.device("cpu")))
    model.eval()


# ----------------------------
# Routes
# ----------------------------
@app.route('/')
def home():
    return jsonify({"message": "Stock LSTM Forecasting API is running with Scaler!"})


@app.route('/predict', methods=['POST'])
def predict():
    """
    Accepts JSON: {"date": "YYYY-MM-DD", "ticker": "AAPL"}
    Returns predicted price, confidence, and forecast.
    """
    try:
        content = request.get_json()
        date = content.get("date", None)
        ticker = content.get("ticker", "AAPL")

        # Download recent stock data (last 60 days)
        end_date = datetime.today()
        start_date = end_date - timedelta(days=60)
        df = yf.download(ticker, start=start_date, end=end_date)

        if df.empty:
            return jsonify({"error": f"No data found for {ticker}"}), 400

        # Features: Close, Open, Volume
        features = df[["Close", "Open", "Volume"]].values
        dates = df.index.strftime("%Y-%m-%d").tolist()

        # Scale data using fitted scaler
        scaled_features = scaler.transform(features)

        # Prepare input tensor
        input_tensor = torch.tensor(scaled_features, dtype=torch.float32).unsqueeze(0)

        # Load model if not loaded
        global model
        if model is None:
            load_model()

        # Predict
        with torch.no_grad():
            output = model(input_tensor)

        preds_scaled = output.cpu().numpy().reshape(FORECAST_HORIZON, INPUT_SIZE)

        # Inverse transform back to original scale
        preds = scaler.inverse_transform(preds_scaled)[:, 0].tolist()  # Only Close price

        # Forecast dates
        forecast_dates = pd.date_range(
            start=df.index[-1] + pd.Timedelta(days=1),
            periods=FORECAST_HORIZON
        ).strftime("%Y-%m-%d").tolist()

        # Match requested date
        if date in forecast_dates:
            idx = forecast_dates.index(date)
            predicted_price = preds[idx]
        else:
            predicted_price = preds[0]  # default to next day

        confidence = 95.0  # placeholder

        return jsonify({
            "date": date,
            "predicted_price": predicted_price,
            "confidence": confidence,
            "forecast_dates": forecast_dates,
            "forecast": preds
        })

    except Exception as e:
        return jsonify({"error": str(e)})


@app.route('/forecast')
def forecast():
    """Fetch stock data via yfinance and return forecast"""
    try:
        ticker = request.args.get("ticker", "AAPL")

        # Download recent stock data (last 60 days)
        end_date = datetime.today()
        start_date = end_date - timedelta(days=60)
        df = yf.download(ticker, start=start_date, end=end_date)

        if df.empty:
            return jsonify({"error": f"No data found for {ticker}"}), 400

        features = df[["Close", "Open", "Volume"]].values
        dates = df.index.strftime("%Y-%m-%d").tolist()

        # Scale data
        scaled_features = scaler.transform(features)

        # Prepare input tensor
        input_tensor = torch.tensor(scaled_features, dtype=torch.float32).unsqueeze(0)

        # Load model if not loaded
        global model
        if model is None:
            load_model()

        # Predict
        with torch.no_grad():
            output = model(input_tensor)

        preds_scaled = output.cpu().numpy().reshape(FORECAST_HORIZON, INPUT_SIZE)

        # Inverse transform predictions
        preds = scaler.inverse_transform(preds_scaled)[:, 0].tolist()  # Close price only

        # Extend dates for forecast
        forecast_dates = pd.date_range(
            start=df.index[-1] + pd.Timedelta(days=1),
            periods=FORECAST_HORIZON
        ).strftime("%Y-%m-%d").tolist()

        return jsonify({
            "dates": dates + forecast_dates,
            "actual": features[:, 0].tolist(),   # Close price
            "forecast": preds
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ----------------------------
# Run Flask
# ----------------------------
if __name__ == "__main__":
    app.run(debug=True)
