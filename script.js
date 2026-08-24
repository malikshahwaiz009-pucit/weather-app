
const API_KEY = "5bb9ec9dac6dd0879d42b0950ce8d92b";


let currentUnit = "metric"; 
let currentCity = "Jalalpur Pirwala";


const searchInput = document.getElementById("search-input");
const locationBtn = document.getElementById("location-btn");
const cityNameEl = document.getElementById("city-name");
const currentTempEl = document.getElementById("current-temp");
const mainIconEl = document.getElementById("main-weather-icon");
const rainChanceVal = document.getElementById("rain-chance-val");
const realFeelEl = document.getElementById("real-feel");
const windSpeedEl = document.getElementById("wind-speed");
const airRainChanceEl = document.getElementById("air-rain-chance");
const uvIndexEl = document.getElementById("uv-index");
const hourlyContainer = document.getElementById("hourly-container");
const weeklyList = document.getElementById("weekly-list");
const unitToggleBtn = document.getElementById("unit-toggle");

const navItems = document.querySelectorAll(".nav-item");
const tabViews = {
  weather: document.getElementById("weather-tab"),
  cities: document.getElementById("cities-tab"),
  map: document.getElementById("map-tab"),
  settings: document.getElementById("settings-tab")
};

navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    const targetTab = item.getAttribute("data-tab");

    
    navItems.forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");

    
    Object.keys(tabViews).forEach((tabKey) => {
      tabViews[tabKey].classList.add("hidden-view");
      tabViews[tabKey].classList.remove("active-view");
    });

    if (tabViews[targetTab]) {
      tabViews[targetTab].classList.remove("hidden-view");
      tabViews[targetTab].classList.add("active-view");
    }
  });
});


searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && searchInput.value.trim() !== "") {
    currentCity = searchInput.value.trim();
    getWeatherDataByCity(currentCity);
    searchInput.value = "";
    

    document.querySelector('[data-tab="weather"]').click();
  }
});

locationBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        getWeatherDataByCoords(latitude, longitude);
        document.querySelector('[data-tab="weather"]').click();
      },
      () => {
        alert("Unable to access current location. Please check browser permissions.");
      }
    );
  } else {
    alert("Geolocation is not supported by your browser.");
  }
});


if (unitToggleBtn) {
  unitToggleBtn.addEventListener("click", () => {
    currentUnit = currentUnit === "metric" ? "imperial" : "metric";
    unitToggleBtn.textContent = currentUnit === "metric" ? "°C (Metric)" : "°F (Imperial)";
    getWeatherDataByCity(currentCity);
  });
}


document.addEventListener("click", (e) => {
  if (e.target.closest(".city-item")) {
    const cityName = e.target.closest(".city-item").querySelector("span").textContent;
    currentCity = cityName;
    getWeatherDataByCity(cityName);
    document.querySelector('[data-tab="weather"]').click();
  }
});


async function getWeatherDataByCity(city) {
  try {
    const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${currentUnit}&appid=${API_KEY}`;
    const response = await fetch(currentUrl);

    if (response.status === 401) {
      throw new Error("Your API key is still activating on OpenWeatherMap servers. Please wait 15-30 minutes.");
    }
    if (!response.ok) {
      throw new Error("City not found. Please check spelling.");
    }

    const currentData = await response.json();
    const { lat, lon } = currentData.coord;

    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${currentUnit}&appid=${API_KEY}`;
    const forecastResponse = await fetch(forecastUrl);
    const forecastData = await forecastResponse.json();

    updateUI(currentData, forecastData);
  } catch (error) {
    alert(error.message);
  }
}

async function getWeatherDataByCoords(lat, lon) {
  try {
    const currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${currentUnit}&appid=${API_KEY}`;
    const response = await fetch(currentUrl);

    if (response.status === 401) {
      throw new Error("API Key activation pending. Please wait 15-30 minutes.");
    }

    const currentData = await response.json();
    currentCity = currentData.name;

    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${currentUnit}&appid=${API_KEY}`;
    const forecastResponse = await fetch(forecastUrl);
    const forecastData = await forecastResponse.json();

    updateUI(currentData, forecastData);
  } catch (error) {
    alert(error.message || "Error retrieving weather for your location.");
  }
}

function updateUI(current, forecast) {
  const unitSymbol = currentUnit === "metric" ? "°" : "°F";
  const speedSymbol = currentUnit === "metric" ? "km/h" : "mph";

  
  cityNameEl.textContent = current.name;
  currentTempEl.textContent = `${Math.round(current.main.temp)}${unitSymbol}`;
  mainIconEl.src = `https://openweathermap.org/img/wn/${current.weather[0].icon}@4x.png`;

  
  realFeelEl.textContent = `${Math.round(current.main.feels_like)}${unitSymbol}`;
  
  const windVal = currentUnit === "metric" ? (current.wind.speed * 3.6).toFixed(1) : current.wind.speed.toFixed(1);
  windSpeedEl.textContent = `${windVal} ${speedSymbol}`;

  
  const todayForecasts = forecast.list.slice(0, 8);
  const maxPop = Math.max(...todayForecasts.map((item) => item.pop || 0));
  const popValue = Math.round(maxPop * 100);

  rainChanceVal.textContent = `${popValue}%`;
  airRainChanceEl.textContent = `${popValue}%`;
  uvIndexEl.textContent = "3"; 

  
  hourlyContainer.innerHTML = "";
  const hourlyItems = forecast.list.slice(0, 6);

  hourlyItems.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const div = document.createElement("div");
    div.className = "hourly-item";
    div.innerHTML = `
      <span class="time">${timeStr}</span>
      <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png" width="35" alt="icon">
      <span class="temp">${Math.round(item.main.temp)}${unitSymbol}</span>
    `;
    hourlyContainer.appendChild(div);
  });

  
  weeklyList.innerHTML = "";
  const dailyItems = forecast.list.filter((item) => item.dt_txt.includes("12:00:00"));

  dailyItems.forEach((item, index) => {
    const date = new Date(item.dt * 1000);
    const dayName = index === 0 ? "Today" : date.toLocaleDateString('en-US', { weekday: 'short' });

    const div = document.createElement("div");
    div.className = "weekly-item";
    div.innerHTML = `
      <span class="day">${dayName}</span>
      <div class="weather-type">
        <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png" width="30" alt="icon">
        <span>${item.weather[0].main}</span>
      </div>
      <span class="temp-range"><strong>${Math.round(item.main.temp_max)}</strong>/${Math.round(item.main.temp_min)}</span>
    `;
    weeklyList.appendChild(div);
  });
}


getWeatherDataByCity("Jalalpur Pirwala");