// ATENÇÃO: substitua pela sua chave gratuita obtida em https://www.weatherapi.com/
const apiKey = "SUA_CHAVE_AQUI";

// Elementos do DOM
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

const idleState = document.getElementById("idle-state");
const loadingState = document.getElementById("loading-state");
const weatherResult = document.getElementById("weather-result");
const errorMessage = document.getElementById("error-message");

const cityNameEl = document.getElementById("city-name");
const localTimeEl = document.getElementById("local-time");
const weatherIconEl = document.getElementById("weather-icon");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const feelsLikeEl = document.getElementById("feels-like");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");
const pressureEl = document.getElementById("pressure");
const visibilityEl = document.getElementById("visibility");
const uvIndexEl = document.getElementById("uv-index");

// Busca ao clicar no botão
searchBtn.addEventListener("click", buscarClima);

// Busca também ao pressionar Enter no campo de texto
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    buscarClima();
  }
});

async function buscarClima() {
  const city = cityInput.value.trim();

  if (city === "") {
    return;
  }

  mostrarEstado("loading");

  const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(
    city
  )}&aqi=no&lang=pt`;

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("Cidade não encontrada");
    }

    const data = await response.json();
    exibirClima(data);
  } catch (erro) {
    mostrarEstado("error");
  }
}

// Alterna qual painel fica visível: "idle" | "loading" | "result" | "error"
function mostrarEstado(estado) {
  idleState.classList.toggle("hidden", estado !== "idle");
  loadingState.classList.toggle("hidden", estado !== "loading");
  weatherResult.classList.toggle("hidden", estado !== "result");
  errorMessage.classList.toggle("hidden", estado !== "error");
}

function exibirClima(data) {
  const { location, current } = data;

  cityNameEl.textContent = `${location.name}, ${location.country}`;
  localTimeEl.textContent = `Hora local: ${location.localtime}`;

  weatherIconEl.src = `https:${current.condition.icon}`;
  weatherIconEl.alt = current.condition.text;

  temperatureEl.textContent = `${current.temp_c}°C`;
  conditionEl.textContent = current.condition.text;

  feelsLikeEl.textContent = `${current.feelslike_c}°C`;
  humidityEl.textContent = `${current.humidity}%`;
  windSpeedEl.textContent = `${current.wind_kph} km/h`;
  pressureEl.textContent = `${current.pressure_mb} mb`;
  visibilityEl.textContent = `${current.vis_km} km`;
  uvIndexEl.textContent = current.uv;

  mostrarEstado("result");
}
