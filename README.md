# Weather Intelligence App 🌤️

An interactive, AI-designed Weather Intelligence Application built with **React**, **Vite**, and **Tailwind CSS**. The app consumes open weather endpoints from Open-Meteo to deliver real-time meteorological insights, multi-day forecasting, dynamic activity recommendations, and graceful error handling.

---

## 🛠️ Tech Stack & Prerequisites

* **Frontend:** React 18 / Vite 6 / Tailwind CSS
* **Icons:** Lucide React
* **APIs:** 
  * [Open-Meteo Geocoding API](https://geocoding-api.open-meteo.org/v1/search)
  * [Open-Meteo Forecast API](https://api.open-meteo.org/v1/forecast)
* **Hosting & Deployment:** Cloudflare Pages / Workers Edge Network
* **No Private API Keys Required**

---

## 🚀 Key Features

1. **City Search & Geocoding:** Translates user search queries into exact latitude and longitude coordinates.
2. **Current Weather & 7-Day Forecast:** Displays current temperature, wind speeds, daily high/low limits, and weather conditions.
3. **Smart Outdoor Recommendations:** Calculates daily planning and apparel suggestions based on real-time temperature thresholds.
4. **Graceful Error Handling:** Provides user-friendly alerts (e.g., `"City not found"`) when invalid city names or network failures occur.

---

## 💻 Local Development Setup

To run this project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/vigneshtamilarasan-tiger/weather-intelligence-app.git](https://github.com/vigneshtamilarasan-tiger/weather-intelligence-app.git)
   cd weather-intelligence-app

   npm install

   npm run dev

   npm run build
npm run preview

1. Generation & GitHub Sync
Prompts and initial application architecture were constructed using Google AI Studio App Build.

Source code (package.json, src/App.jsx, vite.config.js, etc.) was committed and pushed to GitHub.

2. Cloudflare Deployment
The GitHub repository is directly connected to Cloudflare Pages / Workers.

Build Command: npm run build

Build Output Directory: dist

Node/Vite Environment: Configured with Vite 6+ compatibility for automated edge deployments.
