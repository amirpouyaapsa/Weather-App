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

function getWeatherInfo(code) {
    if (code === 0) {
        return { text: "آسمان صاف", icon: "pic/sun.svg" };

    } else if (code === 1) {
        return { text: "عمدتاً صاف", icon: "pic/sun.svg" };

    } else if (code === 2) {
        return { text: "نیمه ابری", icon: "pic/sun_cloud.svg" };

    } else if (code === 3) {
        return { text: "ابری", icon: "pic/cloud.svg" };

    } else if ([45, 48].includes(code)) {
        return { text: "مه", icon: "pic/fog.svg" };

    } else if ([51, 53, 55].includes(code)) {
        return { text: "نم‌نم باران", icon: "pic/cloud_little_rain.svg" };

    } else if ([56, 57].includes(code)) {
        return { text: "نم‌نم باران یخ‌زننده", icon: "pic/cloud_little_rain.svg" };

    } else if ([61, 63].includes(code)) {
        return { text: "باران", icon: "pic/big_rain_drops.svg" };

    } else if (code === 65) {
        return { text: "باران شدید", icon: "pic/big_rain_drops.svg" };

    } else if ([66, 67].includes(code)) {
        return { text: "باران یخ‌زننده", icon: "pic/big_rain_drops.svg" };

    } else if ([71, 73].includes(code)) {
        return { text: "برف", icon: "pic/snow.svg" };

    } else if (code === 75) {
        return { text: "برف سنگین", icon: "pic/snow.svg" };

    } else if (code === 77) {
        return { text: "دانه‌های برف", icon: "pic/snow.svg" };

    } else if ([80, 81].includes(code)) {
        return { text: "رگبار", icon: "pic/big_rain_drops.svg" };

    } else if (code === 82) {
        return { text: "رگبار شدید", icon: "pic/big_rain_drops.svg" };

    } else if (code === 85) {
        return { text: "رگبار برف", icon: "pic/snow.svg" };

    } else if (code === 86) {
        return { text: "رگبار برف شدید", icon: "pic/snow.svg" };

    } else if (code === 95) {
        return { text: "رعد و برق", icon: "pic/zaps.svg" };

    } else if ([96, 99].includes(code)) {
        return { text: "رعد و برق همراه تگرگ", icon: "pic/zaps.svg" };

    } else if (code === 97) {
        return { text: "رعد و برق شدید همراه تگرگ", icon: "pic/zaps.svg" };

    } else {
        return { text: "وضعیت نامشخص", icon: "pic/cloud.svg" };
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
const suggestionItems = suggestionsList.querySelectorAll(".weather__suggestion");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const maxTempEl = document.getElementById("max_temp");
const minTempEl = document.getElementById("min_temp");
const mainIcon = document.querySelector(".weather__icon img");
const dateEl = document.querySelector(".weather__date");
const forecastItems = document.querySelectorAll(".weather__forecast-item");
const forecastBox = document.querySelector(".weather__forecast-list");
const loadingEl = document.getElementById("loading");
const loadingError = document.getElementById("loading-error");
const clearSearch = document.querySelector("#clear-search");

//================================================================================== دریافت اطلاعات و پردازش آن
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
        loadingError.textContent = "دریافت اطلاعات ممکن نشد. اینترنت را بررسی کنید و دوباره تلاش کنید.";
        loadingError.hidden = false;
        temperatureEl.textContent = "";
    }
}

//========================================================================================== نمایش دمای روز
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

        item.querySelector(".weather__forecast-day").textContent = forecast.day.toLocaleDateString("fa-IR", {weekday: "long"});

        const icon = item.querySelector(".weather__forecast-icon");
        icon.src = forecast.icon;
        icon.alt = "وضعیت هوا";

        item.querySelector(".weather__forecast-max bdi").textContent = toFa(forecast.max) + "°";
        item.querySelector(".weather__forecast-min bdi").textContent = toFa(forecast.min) + "°";

        item.style.opacity = "1";
    });
}

//=================================================================================== پیشنهاد نوار جستجو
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

clearSearch.addEventListener("click", () => {
    cityInput.value = "";
    suggestionsList.hidden = true;
    localStorage.removeItem("city");
    cityInput.focus();
});

// ================================================================================ فراخوانی
const savedCity = localStorage.getItem("city");
const selectedCity = savedCity || "تهران";

cityInput.value = selectedCity;
getWeather(selectedCity);



















// const forecast = {
//     day: daily.time[i],
//     icon: weather.icon,
//     text: weather.text,
//     min: daily.temperature_2m_min[i],
//     max: daily.temperature_2m_max[i]
// };


// const now = new Date();
// const hour = now.getHours();

// function setTheme(hour) {
//     if (hour >= 6 && hour < 18) {
//         document.body.classList.remove("night");
//         document.body.classList.add("day");
//     } else {
//         document.body.classList.remove("day");
//         document.body.classList.add("night");
//     }
// }

// setInterval(() => {
//     const hour = new Date().getHours();
//     setTheme(hour);
// }, 60000);

// const today = new Date();

// const persianDate = new Intl.DateTimeFormat("fa-IR", {
//     calendar: "persian"
// }).format(today);

// console.log(persianDate);

// function updateDate() {
//     dateElement.textContent = new Intl.DateTimeFormat("fa-IR", {
//         calendar: "persian"
//     }).format(new Date());
// }

// updateDate();

// setInterval(updateDate, 60000);

// new Intl.DateTimeFormat("fa-IR", {
//     calendar: "persian",
//     dateStyle: "full"
// }).format(new Date());



// const cityList = document.querySelector("#cityList");
// // const forecastBox = document.querySelector("#forecast");

// for (const city of cities) {
//     const button = document.createElement("button");
//     button.textContent = city.name;
//     cityList.append(button);
//     button.addEventListener("click", function() {
//         showForecast(city.forecast);
//         cityList.classList.remove("open");
//     });
// }


