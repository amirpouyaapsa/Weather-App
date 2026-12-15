console.log("به اپلیکیشن آب و هوا خوش آمدید!")
console.log("فایل جاوااسکریپت با موفقیت به HTML وصل شد.")

const cities = {
  "تهران": { lat: 35.69, lon: 51.39 },
  "مشهد": { lat: 36.30, lon: 59.60 },
  "اصفهان": { lat: 32.65, lon: 51.67 },
  "شیراز": { lat: 29.59, lon: 52.58 },
  "تبریز": { lat: 38.08, lon: 46.29 },
  "اهواز": { lat: 31.32, lon: 48.67 },
  "رشت": { lat: 37.28, lon: 49.58 },
  "یزد": { lat: 31.90, lon: 54.37 }
};

const weatherCodes = {
  0:  { text: "آسمان صاف",        icon: "pic/sun.svg" },
  1:  { text: "عمدتاً صاف",        icon: "pic/sun.svg" },
  2:  { text: "نیمه ابری",        icon: "pic/sun_cloud.svg" },
  3:  { text: "ابری",              icon: "pic/cloud.svg" },
  45: { text: "مه",                icon: "pic/fog.svg" },
  48: { text: "مه",                icon: "pic/fog.svg" },
  51: { text: "نم‌نم باران",       icon: "pic/cloud_little_rain.svg" },
  53: { text: "نم‌نم باران",       icon: "pic/cloud_little_rain.svg" },
  55: { text: "نم‌نم باران",       icon: "pic/cloud_little_rain.svg" },
  61: { text: "باران",             icon: "pic/big_rain_drops.svg" },
  63: { text: "باران",             icon: "pic/big_rain_drops.svg" },
  65: { text: "باران شدید",        icon: "pic/big_rain_drops.svg" },
  71: { text: "برف",               icon: "pic/snow.svg" },
  73: { text: "برف",               icon: "pic/snow.svg" },
  75: { text: "برف سنگین",        icon: "pic/snow.svg" },
  80: { text: "رگبار",             icon: "pic/big_rain_drops.svg" },
  81: { text: "رگبار",             icon: "pic/big_rain_drops.svg" },
  82: { text: "رگبار شدید",        icon: "pic/big_rain_drops.svg" },
  95: { text: "رعد و برق",         icon: "pic/zaps.svg" },
  96: { text: "رعد و برق و تگرگ",  icon: "pic/zaps.svg" },
  99: { text: "رعد و برق و تگرگ",  icon: "pic/zaps.svg" }
};

function getWeatherInfo(code) {
    return weatherCodes[code] || { text: "نامشخص", icon: "pic/cloud.svg" };
}

const cityInput = document.getElementById("city");
const suggestionsList = document.getElementById("suggestions");
const suggestionItems = suggestionsList.querySelectorAll(".weather__suggestion");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const maxTempEl = document.getElementById("max_temp");
const minTempEl = document.getElementById("min_temp");
const mainIcon = document.querySelector(".weather__icon img");
const dateEl = document.querySelector(".weather__date");
const forecastItems = document.querySelectorAll(".weather__forecast-item");
const loadingEl = document.getElementById("loading");
const loadingError = document.getElementById("loading-error");


const errorEl = document.createElement("div");
errorEl.hidden = true;
errorEl.style.color = "red";
errorEl.style.textAlign = "center";
document.querySelector(".weather__current").prepend(errorEl);

function toFa(number) {
  return Math.round(number).toLocaleString("fa-IR");
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
}

function hideError() {
  errorEl.hidden = true;
}

function showLoading() {
    hideError();
    loadingEl.hidden = false;
    loadingError.hidden = true;
    loadingError.textContent = "";
    document.querySelector(".weather__current").style.visibility = "hidden";
    document.querySelector(".weather__forecast").style.visibility = "hidden";
    dateEl.style.visibility = "hidden";
}

function showWeather(data) {
  loadingEl.hidden = true;
  document.querySelector(".weather__current").style.visibility = "visible";
  document.querySelector(".weather__forecast").style.visibility = "visible";
  dateEl.style.visibility = "visible";

  const info = getWeatherInfo(data.current.weather_code);

  temperatureEl.textContent = toFa(data.current.temperature_2m) + "°";
  conditionEl.textContent = info.text;
  mainIcon.src = info.icon;
  mainIcon.alt = info.text;
  maxTempEl.textContent = toFa(data.daily.temperature_2m_max[0]) + "°";
  minTempEl.textContent = toFa(data.daily.temperature_2m_min[0]) + "°";

  forecastItems.forEach(function (item, i) {
    const index = i + 1;
    const date = new Date(data.daily.time[index]);
    const dayInfo = getWeatherInfo(data.daily.weather_code[index]);

    item.querySelector(".weather__forecast-day").textContent =
      date.toLocaleDateString("fa-IR", { weekday: "long" });

    const icon = item.querySelector(".weather__forecast-icon");
    icon.src = dayInfo.icon;
    icon.alt = dayInfo.text;

    item.querySelector(".weather__forecast-max bdi").textContent =
      toFa(data.daily.temperature_2m_max[index]) + "°";
    item.querySelector(".weather__forecast-min bdi").textContent =
      toFa(data.daily.temperature_2m_min[index]) + "°";

    item.style.opacity = "1";
  });
}

async function getWeather(cityName) {
  const city = cities[cityName];
  if (!city) return;

  const url =
    "https://api.open-meteo.com/v1/forecast" +
    "?latitude=" + city.lat +
    "&longitude=" + city.lon +
    "&current=temperature_2m,weather_code" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
    "&timezone=auto&forecast_days=7";

  showLoading(); 

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }

    const data = await response.json();
    showWeather(data);
  } catch (error) {
    console.error(error);
    loadingEl.hidden = false;
    loadingEl.querySelector("img").hidden = true;
    loadingError.textContent =
        "دریافت اطلاعات ممکن نشد. اینترنت را بررسی کنید و دوباره تلاش کنید.";

    loadingError.hidden = false;
    temperatureEl.textContent = "";
}
}

function showSuggestions(text) {
  const matches = Object.keys(cities).filter(function (name) {
    return text !== "" && name.startsWith(text);
  });

  if (matches.length === 0) {
    suggestionsList.hidden = true;
    return;
  }

  suggestionItems.forEach(function (li, i) {
    const name = matches[i];
    if (!name) {
      li.hidden = true;
      return;
    }
    li.hidden = false;
    li.dataset.city = name;
    li.querySelector(".weather__suggestion-match").textContent = text;
    li.querySelector(".weather__suggestion-rest").textContent = name.slice(text.length);
  });

  suggestionsList.hidden = false;
}

function selectCity(name) {
  cityInput.value = name;
  suggestionsList.hidden = true;
  getWeather(name);
}

cityInput.addEventListener("input", function () {
  showSuggestions(cityInput.value.trim());
});

cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    const name = cityInput.value.trim();
    if (cities[name]) {
      selectCity(name);
    }
  }
});

suggestionItems.forEach(function (li) {
  li.addEventListener("click", function () {
    selectCity(li.dataset.city);
  });
});

dateEl.textContent = new Date().toLocaleDateString("fa-IR", {
  weekday: "long",
  day: "numeric",
  month: "long"
});

cityInput.value = "تهران";
getWeather("تهران");