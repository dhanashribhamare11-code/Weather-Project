const apiKey = "YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const refreshBtn = document.getElementById("refreshBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const loading = document.getElementById("loading");

let currentCity = "";

async function getWeather(city) {
  try {
    loading.style.display = "block";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );

    const data = await response.json();

    loading.style.display = "none";

    if (data.cod !== 200) {
      alert("City not found");
      return;
    }

    currentCity = data.name;

    cityName.textContent = data.name;
    temperature.textContent = Math.round(data.main.temp) + "°C";
    condition.textContent = data.weather[0].description;
    humidity.textContent = data.main.humidity;
    wind.textContent = data.wind.speed;

    weatherIcon.src =
      "https://openweathermap.org/img/wn/" +
      data.weather[0].icon +
      "@2x.png";

  } catch (error) {
    loading.style.display = "none";
    alert("Error fetching data");
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});

refreshBtn.addEventListener("click", () => {
  if (currentCity !== "") {
    getWeather(currentCity);
  }
});