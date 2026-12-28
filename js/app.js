console.log("به اپلیکیشن آب و هوا خوش آمدید!")
console.log("فایل جاوااسکریپت با موفقیت به HTML وصل شد.")

const cities = {
    "اراک": { lat: 34.09, lon: 49.69 },
    "اردبیل": { lat: 38.25, lon: 48.29 },
    "ارومیه": { lat: 37.55, lon: 45.08 },
    "اصفهان": { lat: 32.65, lon: 51.67 },
    "اهواز": { lat: 31.32, lon: 48.67 },
    "ایلام": { lat: 33.64, lon: 46.42 },
    "بجنورد": { lat: 37.47, lon: 57.33 },
    "بندرعباس": { lat: 27.19, lon: 56.28 },
    "بوشهر": { lat: 28.97, lon: 50.84 },
    "بیرجند": { lat: 32.87, lon: 59.22 },
    "تبریز": { lat: 38.08, lon: 46.29 },
    "تهران": { lat: 35.69, lon: 51.39 },
    "خرم‌آباد": { lat: 33.49, lon: 48.36 },
    "رشت": { lat: 37.28, lon: 49.58 },
    "زاهدان": { lat: 29.50, lon: 60.86 },
    "زنجان": { lat: 36.68, lon: 48.50 },
    "ساری": { lat: 36.56, lon: 53.06 },
    "سمنان": { lat: 35.58, lon: 53.39 },
    "سنندج": { lat: 35.31, lon: 47.00 },
    "شهرکرد": { lat: 32.33, lon: 50.86 },
    "شیراز": { lat: 29.59, lon: 52.58 },
    "قزوین": { lat: 36.27, lon: 50.00 },
    "قم": { lat: 34.64, lon: 50.88 },
    "کرج": { lat: 35.83, lon: 50.99 },
    "کرمان": { lat: 30.28, lon: 57.08 },
    "کرمانشاه": { lat: 34.31, lon: 47.07 },
    "گرگان": { lat: 36.84, lon: 54.44 },
    "مشهد": { lat: 36.30, lon: 59.60 },
    "همدان": { lat: 34.80, lon: 48.51 },
    "یاسوج": { lat: 30.67, lon: 51.59 },
    "یزد": { lat: 31.90, lon: 54.37 },
};

function getWeatherInfo(code, isNight = false) {
    if (code === 0) {
        return { text: "آسمان صاف", icon: isNight ? "assets/images/weather/night/moon_stars.svg" : "assets/images/weather/day/sun.svg" };

    } else if (code === 1) {
        return { text: "عمدتاً صاف", icon: isNight ? "assets/images/weather/night/moon.svg" : "assets/images/weather/day/sun.svg" };

    } else if (code === 2) {
        return { text: "نیمه ابری", icon: isNight ? "assets/images/weather/night/moon_cloud.svg" : "assets/images/weather/day/sun_cloud.svg" };

    } else if (code === 3) {
        return { text: "ابری", icon: "assets/images/weather/cloudy/cloud.svg"};

    } else if ([45, 48].includes(code)) {
        return { text: "مه", icon: "assets/images/weather/cloudy/fog.svg" };

    } else if (code === 51) {
        return { text: "نم‌نم باران سبک", icon: isNight ? "assets/images/weather/rain/moon_cloud_little_rain.svg" : "assets/images/weather/rain/cloud_little_rain.svg" };

    } else if (code === 53) {
        return { text: "نم‌نم باران متوسط", icon: isNight ? "assets/images/weather/rain/moon_cloud_mid_rain.svg" : "assets/images/weather/rain/cloud_mid_rain.svg" };

    } else if (code === 55) {
        return { text: "نم‌نم باران شدید", icon: isNight ? "assets/images/weather/rain/moon_cloud_big_rain.svg" : "assets/images/weather/rain/cloud_big_rain.svg" };

    } else if (code === 56) {
        return { text: "نم‌نم باران یخ‌زننده سبک", icon: isNight ? "assets/images/weather/rain/moon_cloud_little_rain.svg" : "assets/images/weather/rain/cloud_little_rain.svg" };

    } else if (code === 57) {
        return { text: "نم‌نم باران یخ‌زننده متراکم", icon: isNight ? "assets/images/weather/rain/moon_cloud_mid_rain.svg" : "assets/images/weather/rain/cloud_mid_rain.svg" };

    } else if (code === 61) {
        return { text: "باران سبک", icon: isNight ? "assets/images/weather/rain/moon_cloud_little_rain.svg" : "assets/images/weather/rain/cloud_little_rain.svg" };

    } else if (code === 63) {
        return { text: "باران متوسط", icon: isNight ? "assets/images/weather/rain/moon_cloud_mid_rain.svg" : "assets/images/weather/rain/cloud_mid_rain.svg" };

    } else if (code === 65) {
        return { text: "باران شدید", icon: isNight ? "assets/images/weather/rain/moon_cloud_big_rain.svg" : "assets/images/weather/rain/cloud_big_rain.svg" };

    } else if (code === 66) {
        return { text: "باران یخ‌زننده سبک", icon: isNight ? "assets/images/weather/rain/moon_cloud_little_rain.svg" : "assets/images/weather/rain/cloud_little_rain.svg" };

    } else if (code === 67) {
        return { text: "باران یخ‌زننده شدید", icon: isNight ? "assets/images/weather/rain/moon_cloud_big_rain.svg" : "assets/images/weather/rain/cloud_big_rain.svg" };

    } else if (code === 71) {
        return { text: "برف سبک", icon: isNight ? "assets/images/weather/snow/moon_cloud_little_snow.svg" : "assets/images/weather/snow/cloud_little_snow.svg" };

    } else if (code === 73) {
        return { text: "برف متوسط", icon: isNight ? "assets/images/weather/snow/moon_cloud_mid_snow.svg" : "assets/images/weather/snow/cloud_mid_snow.svg" };

    } else if (code === 75) {
        return { text: "برف شدید", icon: isNight ? "assets/images/weather/snow/moon_cloud_snow.svg" : "assets/images/weather/snow/cloud_snow.svg" };

    } else if (code === 77) {
        return { text: "دانه‌های برف", icon: isNight ? "assets/images/weather/snow/moon_cloud_snow.svg" : "assets/images/weather/snow/big_snow_little_snow.svg" };

    } else if ([80, 81].includes(code)) {
        return { text: "رگبار", icon: isNight ? "assets/images/weather/rain/moon_cloud_angled_rain.svg" : "assets/images/weather/rain/cloud_angled_rain.svg" };

    } else if (code === 82) {
        return { text: "رگبار شدید", icon: isNight ? "assets/images/weather/rain/moon_cloud_big_rain.svg" : "assets/images/weather/rain/cloud_big_rain.svg" };

    } else if (code === 85) {
        return { text: "رگبار برف", icon: isNight ? "assets/images/weather/snow/moon_cloud_little_snow.svg" : "assets/images/weather/snow/cloud_little_snow.svg" };

    } else if (code === 86) {
        return { text: "رگبار برف شدید", icon: isNight ? "assets/images/weather/snow/moon_cloud_snow.svg" : "assets/images/weather/snow/cloud_snow.svg" };

    } else if (code === 95) {
        return { text: "رعد و برق", icon: isNight ? "assets/images/weather/storm/moon_cloud_zap.svg" : "assets/images/weather/storm/cloud_zap.svg" };

    } else if (code === 96) {
        return { text: "رعد و برق همراه تگرگ سبک", icon: isNight ? "assets/images/weather/storm/moon_cloud_hailstones.svg" : "assets/images/weather/storm/cloud_hailstones.svg" };

    } else if (code === 97) {
        return { text: "رعد و برق شدید", icon: isNight ? "assets/images/weather/storm/moon_cloud_zap.svg" : "assets/images/weather/storm/cloud_3_zap.svg" };

    } else if (code === 99) {
        return { text: "رعد و برق همراه تگرگ شدید", icon: isNight ? "assets/images/weather/storm/moon_cloud_hailstones.svg" : "assets/images/weather/storm/cloud_hailstones.svg" };

    } else {
        return { text: "وضعیت نامشخص", icon: "assets/images/weather/cloudy/cloud.svg" };
    }
}

//================================================================================ توابع کمکی
function toFa(number) {
    const rounded = Math.round(number);
    const result = rounded === 0 ? 0 : rounded;
    return result.toLocaleString("fa-IR");
}


function showLoading() {
    loadingEl.hidden = false;
    
    loadingError.hidden = true;
    loadingError.textContent = "";
    document.querySelector(".weather__current").style.visibility = "hidden";
    document.querySelector(".weather__forecast").style.visibility = "hidden";
    dateEl.style.visibility = "hidden";
    loadingEl.querySelector("img").hidden = false;
}

//================================================================================= متغیرهای اصلی
const cityInput = document.getElementById("city");
const suggestionsList = document.getElementById("suggestions");
const suggestionTemplate = document.getElementById("suggestion-template");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const maxTempEl = document.getElementById("max_temp");
const minTempEl = document.getElementById("min_temp");
const mainIcon = document.querySelector(".weather__icon img");
const dateEl = document.querySelector(".weather__date");
const forecastItems = document.querySelectorAll(".weather__forecast-item");
const loadingEl = document.getElementById("loading");
const loadingError = document.getElementById("loading-error");
const clearSearch = document.querySelector("#clear-search");
const weatherEl = document.querySelector(".weather");
//================================================================================== دریافت اطلاعات و پردازش آن
let currentCity = "";
let requestId = 0;

async function getWeather(cityName, silent = false) {
    const city = cities[cityName];
    if (!city) return;
    currentCity = cityName;
    const thisRequestId = ++requestId;

    const url =
        "https://api.open-meteo.com/v1/forecast" +
        "?latitude=" + city.lat +
        "&longitude=" + city.lon +
        "&current=temperature_2m,weather_code,is_day" +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
        "&timezone=auto&forecast_days=7";

    if (!silent) showLoading();

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }
        const data = await response.json();
        if (thisRequestId !== requestId || cityName !== currentCity) return;
        showWeather(data);

    } catch (error) {
        console.error(error);
        if (thisRequestId !== requestId || cityName !== currentCity || silent) return;
        loadingEl.hidden = false;
        loadingEl.querySelector("img").hidden = true;
        loadingError.textContent = "دریافت اطلاعات ممکن نشد. اینترنت را بررسی کنید و دوباره تلاش کنید.";
        loadingError.hidden = false;
        temperatureEl.textContent = "";
    }
}

//========================================================================================== نمایش دمای روز
function showWeather(data) {
    const isNight = data.current.is_day === 0;
    localStorage.setItem("isNight", isNight);
    weatherEl.classList.toggle("night", isNight);

    dateEl.textContent = new Date(data.daily.time[0]).toLocaleDateString("fa-IR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        timeZone: "UTC"
    });

    loadingEl.hidden = true;
    document.querySelector(".weather__current").style.visibility = "visible";
    document.querySelector(".weather__forecast").style.visibility = "visible";
    dateEl.style.visibility = "visible";

    const info = getWeatherInfo(data.current.weather_code, isNight);
    
    temperatureEl.textContent = toFa(data.current.temperature_2m) + "°";
    conditionEl.textContent = info.text;
    mainIcon.src = info.icon;
    mainIcon.alt = info.text;
    maxTempEl.textContent = toFa(data.daily.temperature_2m_max[0]) + "°";
    minTempEl.textContent = toFa(data.daily.temperature_2m_min[0]) + "°";

    const forecastList = [];

    for (let i = 1; i <= 6; i++) {
        const day = new Date(data.daily.time[i]);
        const dayInfo = getWeatherInfo(data.daily.weather_code[i]);
        const min = data.daily.temperature_2m_min[i];
        const max = data.daily.temperature_2m_max[i];

        forecastList.push({
            day: day,
            icon: dayInfo.icon,
            min: min,
            max: max
        });
    }
    showForecast(forecastList);
}

//================================================================================= نمایش پیشبینی
function showForecast(forecastList) {
    forecastList.forEach(function (forecast, i) {
        const item = forecastItems[i];

        item.querySelector(".weather__forecast-day").textContent = forecast.day.toLocaleDateString("fa-IR", {weekday: "long", timeZone: "UTC"});

        const icon = item.querySelector(".weather__forecast-icon");
        icon.src = forecast.icon;
        icon.alt = "وضعیت هوا";

        item.querySelector(".weather__forecast-max .weather__forecast-value").textContent = toFa(forecast.max) + "°";
        item.querySelector(".weather__forecast-min .weather__forecast-value").textContent = toFa(forecast.min) + "°";

        item.style.opacity = "1";
    });
}

//=================================================================================== پیشنهاد نوار جستجو
function showSuggestions(text) {
    const matches = Object.keys(cities).filter(function (name) {
        return text !== "" && name.startsWith(text);
    });

    suggestionsList.replaceChildren();

    if (matches.length === 0) {
        suggestionsList.hidden = true;
        return;
    }

    matches.forEach(function (name) {
        const item = suggestionTemplate.content.firstElementChild.cloneNode(true);

        item.dataset.city = name;
        item.querySelector(".weather__suggestion-match").textContent = text;
        item.querySelector(".weather__suggestion-rest").textContent = name.slice(text.length);

        item.addEventListener("click", function () {
            selectCity(item.dataset.city);
        });

        suggestionsList.appendChild(item);
    });
    suggestionsList.hidden = false;
}

function selectCity(name) {
    cityInput.value = name;
    suggestionsList.hidden = true;
    localStorage.setItem("city", name);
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

clearSearch.addEventListener("click", () => {
    cityInput.value = "";
    suggestionsList.hidden = true;
    localStorage.removeItem("city");
    // cityInput.focus();
});

//============================================================================== 
setInterval(() => getWeather(currentCity, true), 60000);
// ================================================================================ فراخوانی
const savedNight = localStorage.getItem("isNight");
if (savedNight !== null) {
    weatherEl.classList.toggle("night", savedNight === "true");
}


const savedCity = localStorage.getItem("city");
const selectedCity = savedCity || "تهران";

cityInput.value = selectedCity;
getWeather(selectedCity);
