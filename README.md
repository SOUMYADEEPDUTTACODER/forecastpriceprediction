# 📈 Forecast & Price Prediction Web App  

A modern web application for **time-series forecasting and price prediction**, built with **Flask (Backend)** and **React/HTML/CSS (Frontend)**.  
The project provides an interactive UI with **3D-styled modern design**, real-time forecasting visualization, and price prediction functionality.  

---

## 🚀 Features
- ✅ Forecast future trends using ML models  
- ✅ Price prediction for given input values  
- ✅ Flask backend API for model inference  
- ✅ React-based modern 3D UI frontend  
- ✅ Interactive charts for data visualization  
- ✅ Easy deployment on Heroku, Render, or AWS  

---

## 🛠️ Tech Stack
- **Backend:** Flask (Python)  
- **Frontend:** React.js, Tailwind CSS, Bootstrap (for styling)  
- **ML Models:** Scikit-learn / XGBoost / LSTM (depending on use case)  
- **Deployment:** Gunicorn + Heroku / Docker  

---

## 📂 Project Structure
├── backend/ # Flask backend
│ ├── app.py # Main Flask API
│ ├── models/ # ML/DL models for forecasting
│ ├── requirements.txt # Backend dependencies
│ └── static/uploads/ # Uploaded data (if any)
│
├── frontend/ # React or HTML/CSS/JS frontend
│ ├── public/
│ ├── src/
│ └── package.json
│
├── .gitignore
├── README.md
└── requirements.txt # Root dependency file

Setup Backend
cd backend
python -m venv venv
source venv/bin/activate   # (Windows: venv\Scripts\activate)
pip install -r requirements.txt
python app.py


Backend will start at:
👉 http://127.0.0.1:5000

3️⃣ Setup Frontend
cd frontend
npm install
npm start