# 🌤️ Modern Weather Dashboard

A sleek, responsive, and real-time weather web application built with vanilla HTML5, CSS3, and JavaScript. Powered by the **OpenWeatherMap API**, this dashboard provides live weather updates, daily forecasts, air conditions, and hourly trends for cities worldwide.

---

## ✨ Features

* **Real-Time Data:** Live weather reports including current temperature, feels-like temperature, wind speed, and dynamic rain probability.
* **Forecast Highlights:** 
  * **Hourly Forecast:** Displaying time-based weather trends for the next several hours.
  * **Daily Forecast:** Multi-day forecast breakdown featuring icons and temperature ranges.
* **City Search:** Instant weather lookup for any global city.
* **Geolocation Support:** One-click location detection using your browser's Geolocation API.
* **Unit Switching:** Toggle seamlessly between Metric (°C, km/h) and Imperial (°F, mph) units.
* **Interactive Navigation:** Sidebar menu for quick switching between weather tabs, saved cities, map views, and settings.
* **Responsive UI:** Dark-mode dashboard optimized for desktop and mobile screens.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript (ES6+)
* **API:** [OpenWeatherMap API](https://openweathermap.org/api) (`/weather` and `/forecast` endpoints)
* **Icons:** OpenWeatherMap dynamic icon set

---

## 🚀 Getting Started

### Prerequisites

You need a free API key from OpenWeatherMap to fetch weather data.

1. Go to [OpenWeatherMap](https://home.openweathermap.org/users/sign_up) and sign up for a free account.
2. Navigate to your account settings to retrieve your **API Key**.
> **Note:** New API keys can take anywhere from **10 to 60 minutes** to activate.

### Installation

1. **Clone the Repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git)
   cd YOUR_REPOSITORY_NAME
Set Up Your API Key:
Open script.js and replace the placeholder API key with your active key:

JavaScript
const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
Run the Application:
Open index.html directly in your favorite browser, or serve it using Live Server in VS Code.

📂 Project Structure
Plaintext
├── index.html       # Application markup and layout structure
├── style.css        # Dashboard styling and responsive layout
└── script.js       # Core JS app logic, event listeners, and API calls
🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check out the issues page if you want to contribute.

Fork the Project

Create your Feature Branch (git checkout -b feature/AmazingFeature)

Commit your Changes (git commit -m 'Add some AmazingFeature')

Push to the Branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License
Distributed under the MIT License. See LICENSE for more information.
