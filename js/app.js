
const cities = [
  {
    name: "تهران",
    latitude: 35.6892,
    longitude: 51.389,
  },
  {
    name: "اصفهان",
    latitude: 32.6546,
    longitude: 51.668,
  },
  {
    name: "شیراز",
    latitude: 29.5918,
    longitude: 52.5837,
  },
];

let selectedCity = cities[0];
const forecastList = document.querySelector("#forecast-list");
const citySearch = document.querySelector("#city-search");
const cityList = document.querySelector("#city-list");
const weatherLayout = document.querySelector(".weather-layout");
const loading = document.querySelector(".loading");
const weatherError = document.querySelector(".weather-error");
const retryButton = document.querySelector("#retry-button");

function getWeatherIcon(code) {
  if (code === 0) return "./img/icon/Sun.svg";
  if (code === 1 || code === 2) return "./img/icon/SunCloud.svg";
  if (code === 3) return "./img/icon/Cloud.svg";
  if (code >= 45 && code <= 48) return "./img/icon/Fog.svg";
  if (code >= 51 && code <= 57) return "./img/icon/CloudlittleRain.svg";
  if (code >= 61 && code <= 67) return "./img/icon/CloudmidRain.svg";
  if (code >= 71 && code <= 77) return "./img/icon/Big-snow.svg";
  if (code >= 80 && code <= 82) return "./img/icon/CloudAngledRain.svg";
  if (code >= 85 && code <= 86) return "./img/icon/Cloud-snow.svg";
  if (code >= 95 && code <= 99) return "./img/icon/Cloud3Zap.svg";

  return "./img/icon/Cloud.svg";
}

function getWeatherDescription(code) {
  if (code === 0) return "آفتابی";
  if (code === 1) return "عمدتاً آفتابی";
  if (code === 2) return "نیمه‌ابری";
  if (code === 3) return "ابری";
  if (code >= 45 && code <= 48) return "مه‌آلود";
  if (code >= 51 && code <= 57) return "نم‌نم باران";
  if (code >= 61 && code <= 67) return "بارانی";
  if (code >= 71 && code <= 77) return "برفی";
  if (code >= 80 && code <= 82) return "رگبار باران";
  if (code >= 85 && code <= 86) return "رگبار برف";
  if (code >= 95 && code <= 99) return "رعدوبرق";

  return "وضعیت نامشخص";
}

function showLoading() {
  weatherLayout.classList.remove("is-error");
  weatherError.hidden = true;

  weatherLayout.classList.add("is-loading");
  loading.hidden = false;
}

function hideLoading() {
  weatherLayout.classList.remove("is-loading");
  loading.hidden = true;
}

function renderCurrent(weatherData) {
  document.querySelector("#current-icon").src = weatherData.icon;

  document.querySelector("#temperature").textContent =
    weatherData.temperature.toLocaleString("fa-IR");

  document.querySelector("#description").textContent = weatherData.description;

  document.querySelector("#maxTemperature").textContent =
    weatherData.maxTemperature.toLocaleString("fa-IR");

  document.querySelector("#minTemperature").textContent =
    weatherData.minTemperature.toLocaleString("fa-IR");
}

function renderForecast(forecastData) {
  forecastList.innerHTML = "";

  for (const item of forecastData) {
    const forecastItem = document.createElement("div");
    forecastItem.classList.add("forecast__row");

    const day = document.createElement("span");
    day.classList.add("forecast__day");
    day.textContent = item.day;

    const icon = document.createElement("img");
    icon.classList.add("forecast__icon");
    icon.src = item.icon;
    icon.alt = "آیکون وضعیت هوا";

    const maxTemp = document.createElement("span");
    maxTemp.classList.add("forecast__max");
    maxTemp.textContent =
      item.maxTemperature.toLocaleString("fa-IR") + "° حداکثر";

    const minTemp = document.createElement("span");
    minTemp.classList.add("forecast__min");
    minTemp.textContent =
      item.minTemperature.toLocaleString("fa-IR") + "° حداقل";

    const temperatures = document.createElement("div");
    temperatures.classList.add("forecast__temperatures");

    temperatures.append(maxTemp, minTemp);
    forecastItem.append(day, icon, temperatures);

    forecastList.appendChild(forecastItem);
  }
}

let requestNumber = 0;

async function getWeather(city) {
  const currentRequest = ++requestNumber;

  try {
    showLoading();

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,weather_code&daily=temperature_2m_min,temperature_2m_max,weather_code&timezone=auto&forecast_days=7`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("خطا در دریافت اطلاعات آب‌وهوا");
    }

    const data = await response.json();

    if (currentRequest !== requestNumber) {
      return;
    }

    const weatherData = {
      temperature: data.current.temperature_2m,
      description: getWeatherDescription(data.current.weather_code),
      maxTemperature: data.daily.temperature_2m_max[0],
      minTemperature: data.daily.temperature_2m_min[0],
      icon: getWeatherIcon(data.current.weather_code),
    };

    const forecastData = data.daily.time.slice(1).map((day, index) => {
      const i = index + 1;

      return {
        day: new Date(`${day}T12:00:00`).toLocaleDateString("fa-IR", {
          weekday: "long",
        }),
        icon: getWeatherIcon(data.daily.weather_code[i]),
        maxTemperature: data.daily.temperature_2m_max[i],
        minTemperature: data.daily.temperature_2m_min[i],
      };
    });

    renderCurrent(weatherData);
    renderForecast(forecastData);

    hideLoading();
  } catch (error) {
    if (currentRequest !== requestNumber) {
      return;
    }

    hideLoading();

    weatherLayout.classList.add("is-error");
    weatherError.hidden = false;

    console.error(error);
  }
}

function renderCityOptions(searchValue = "") {
  cityList.innerHTML = "";

  const filteredCities = cities.filter(function (city) {
    return city.name.includes(searchValue.trim());
  });

  if (filteredCities.length === 0) {
    const message = document.createElement("p");
    message.textContent = "شهر مورد نظر پیدا نشد";

    cityList.appendChild(message);
    cityList.hidden = false;
    document.body.classList.add("is-search-open");
    return;
  }

  for (const city of filteredCities) {
    const cityButton = document.createElement("button");
    cityButton.type = "button";

    const locationIcon = document.createElement("img");
    locationIcon.src = "./img/icon/Vector.svg";
    locationIcon.alt = "";

    const cityName = document.createElement("span");
    cityName.textContent = city.name;

    cityButton.append(locationIcon, cityName);
    cityList.appendChild(cityButton);

    cityButton.addEventListener("click", function () {
      selectedCity = city;
      getWeather(city);
      citySearch.value = city.name;
      cityList.hidden = true;
      document.body.classList.remove("is-search-open");

      getWeather(city);
    });
  }

  cityList.hidden = false;
  document.body.classList.add("is-search-open");
}

citySearch.addEventListener("click", function () {
  renderCityOptions();
});

citySearch.addEventListener("input", function () {
  renderCityOptions(citySearch.value);
});

document.addEventListener("click", function (event) {
  if (!event.target.closest(".search-box")) {
    cityList.hidden = true;
    document.body.classList.remove("is-search-open");
  }
});

citySearch.value = cities[0].name;
getWeather(cities[0]);

retryButton.addEventListener("click", function () {
  getWeather(selectedCity);
});
