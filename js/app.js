console.log("به اپلیکیشن آب و هوا خوش آمدید!")
console.log("فایل جاوااسکریپت با موفقیت به HTML وصل شد.")

// const weather = {
//     city: "تهران",
//     temperature: "۱۴",
//     condition: "باران ملایم",
//     min_temp: "۱۷",
//     max_temp: "۲۱",
// };

// function renderCurrent(data){
//     const cityElement = document.querySelector("#city");
//     cityElement.value = data.city;
//     const tempElement = document.querySelector("#temperature");
//     tempElement.textContent = `${data.temperature}°`;
//     // tempElement.textContent = data.temperature;
//     const conditionElement = document.querySelector("#condition");
//     conditionElement.textContent = data.condition;
//     const mintempElement = document.querySelector("#min_temp");
//     mintempElement.querySelector("bdi").textContent = `${data.min_temp}°`;
//     const maxtempElement = document.querySelector("#max_temp");
//     maxtempElement.textContent = `${data.max_temp}°`;
// }

// renderCurrent(weather)

// ==============================================================================

const mashhad = {
  name: "مشهد",
  temperature: 2,
  condition: "بارانی",
  icon: "pic/03_Sun cloud angled rain_optimized.svg",
  maxTemp: 3,
  minTemp: -8,
  forecast: [
    {
      day: "چهارشنبه",
      icon: "pic/05_Cloud 3 zap_optimized.svg",
      minTemp: 0,
      maxTemp: 10
    },
    {
      day: "پنج‌شنبه",
      icon: "pic/06_Cloud angled rain_optimized.svg",
      minTemp: 2,
      maxTemp: 8
    },
    {
      day: "جمعه",
      icon: "pic/07_Cloud little rain_optimized.svg",
      minTemp: 5,
      maxTemp: 15
    },
    {
      day: "شنبه",
      icon: "pic/08_Cloud mid rain_optimized.svg",
      minTemp: 3,
      maxTemp: 7
    },
    {
      day: "یک‌شنبه",
      icon: "pic/09_Sun cloud hailstone_optimized.svg",
      minTemp: -2,
      maxTemp: 6
    },
    {
      day: "دوشنبه",
      icon: "pic/10_Sun cloud mid rain_optimized.svg",
      minTemp: 7,
      maxTemp: 23
    },
  ]
};

const tehran = {
  name: "تهران",
  temperature: 4,
  condition: "احتمال بارش باران",
  icon: "pic/10_Sun cloud mid rain_optimized.svg",
  maxTemp: 10,
  minTemp: 3,
  forecast: [
    {
      day: "چهارشنبه",
      icon: "pic/03_Sun cloud angled rain_optimized.svg",
      minTemp: 11,
      maxTemp: 18
    },
    {
      day: "پنج‌شنبه",
      icon: "pic/09_Sun cloud hailstone_optimized.svg",
      minTemp: 10,
      maxTemp: 15
    },
    {
      day: "جمعه",
      icon: "pic/08_Cloud mid rain_optimized.svg",
      minTemp: 7,
      maxTemp: 12
    },
    {
      day: "شنبه",
      icon: "pic/07_Cloud little rain_optimized.svg",
      minTemp: 5,
      maxTemp: 9
    },
    {
      day: "یک‌شنبه",
      icon: "pic/06_Cloud angled rain_optimized.svg",
      minTemp: 11,
      maxTemp: 14
    },
    {
      day: "دوشنبه",
      icon: "pic/05_Cloud 3 zap_optimized.svg",
      minTemp: 17,
      maxTemp: 24
    },
  ]
};

const cities = ["مشهد", "تهران"];
const weatherData = {
  "مشهد": mashhad,
  "تهران": tehran
};

const cityInput = document.getElementById("city");
const suggestionsList = document.getElementById("suggestions");
const suggestionItems = document.querySelectorAll(".weather__suggestion");
const currentIcon = document.querySelector(".weather__icon img");
const currentTemperature = document.getElementById("temperature");
const currentCondition = document.getElementById("condition");
const currentMax = document.getElementById("max_temp");
const currentMin = document.getElementById("min_temp");
const forecastList = document.querySelector(".weather__forecast-list");

function formatTemp(number) {
    return number.toLocaleString("fa-IR") + "°";
}

function showWeather(city) {
    currentIcon.src = city.icon;
    currentIcon.alt = city.condition;
    currentTemperature.textContent = formatTemp(city.temperature);
    currentCondition.textContent = city.condition;
    currentMax.textContent = formatTemp(city.maxTemp);
    currentMin.textContent = formatTemp(city.minTemp);

    forecastList.innerHTML = "";

    city.forecast.forEach(function (day) {
        forecastList.innerHTML += `
            <li class="weather__forecast-item">
                <span class="weather__forecast-day">${day.day}</span>
                <img class="weather__forecast-icon" src="${day.icon}" alt="">
                <span class="weather__forecast-max">حداکثر <bdi>${formatTemp(day.maxTemp)}</bdi></span>
                <span class="weather__forecast-min">حداقل <bdi>${formatTemp(day.minTemp)}</bdi></span>
            </li>
        `;
    });
}

cityInput.addEventListener("click", function () {
    cityInput.dispatchEvent(new Event("input"));
});

cityInput.addEventListener("input", function () {
    const text = cityInput.value.trim();

    // if (text === "") {
    //     suggestionsList.hidden = true;
    //     return;
    // }

    const results = cities
        .filter(function (city) {
            return city.startsWith(text);
        });

    if (results.length === 0) {
        suggestionsList.hidden = true;
        return;
    }

    suggestionItems.forEach(function (item, index) {
        const city = results[index];

        if (city === undefined) {
            item.hidden = true;
            return;
        }

        item.hidden = false;
        item.dataset.city = city;
        item.querySelector(".weather__suggestion-match").textContent = city.slice(0, text.length);
        item.querySelector(".weather__suggestion-rest").textContent = city.slice(text.length);
    });

    suggestionsList.hidden = false;
});

suggestionItems.forEach(function (item) {
    item.addEventListener("click", function () {
        const cityName = item.dataset.city;

        cityInput.value = cityName;
        suggestionsList.hidden = true;

        if (weatherData[cityName] !== undefined) {
            showWeather(weatherData[cityName]);
        }
    });
});

showWeather(tehran);
const cityElement = document.querySelector("#city");
cityElement.value = "تهران";