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

const savedCity = localStorage.getItem("selectedCity");

let selectedCity =
  cities.find(function (city) {
    return city.name === savedCity;
  }) || cities[0];

const forecastList = document.querySelector("#forecast-list");
const citySearch = document.querySelector("#city-search");
const cityList = document.querySelector("#city-list");
const weatherLayout = document.querySelector(".weather-layout");
const loading = document.querySelector(".loading");
const weatherError = document.querySelector(".weather-error");
const retryButton = document.querySelector("#retry-button");
const closeCitySearch = document.querySelector("#close-city-search");
const searchSubmit = document.querySelector("#search-submit");

closeCitySearch.addEventListener("click", function () {
  cityList.hidden = true;
  citySearch.value = selectedCity.name;
  document.body.classList.remove("is-search-open");
  citySearch.blur();
});

searchSubmit.addEventListener("click", function () {
  const matchedCity = cities.find(function (city) {
    return city.name === citySearch.value.trim();
  });

  if (matchedCity) {
    selectedCity = matchedCity;

    localStorage.setItem("selectedCity", matchedCity.name);

    cityList.hidden = true;
    document.body.classList.remove("is-search-open");

    citySearch.value = matchedCity.name;
    citySearch.blur();

    getWeather(matchedCity);
  }
});
function getForecastIcon(code) {
  if (code === 0) return "./img/icon/Sun.svg";

  if (code === 1 || code === 2) {
    return "./img/icon/SunCloud.svg";
  }

  if (code === 3) return "./img/icon/Cloud.svg";

  if (code >= 45 && code <= 48) {
    return "./img/icon/Fog.svg";
  }

  if (code >= 51 && code <= 57) {
    return "./img/icon/CloudlittleRain.svg";
  }

  if (code >= 61 && code <= 67) {
    return "./img/icon/Sun cloud mid rain.svg";
  }

  if (code >= 71 && code <= 77) {
    return "./img/icon/Big-snow.svg";
  }

  if (code >= 80 && code <= 82) {
    return "./img/icon/CloudAngledRain.svg";
  }

  if (code >= 85 && code <= 86) {
    return "./img/icon/Cloud-snow.svg";
  }

  if (code === 95) {
    return "./img/icon/Cloud3Zap.svg";
  }

  if (code === 96 || code === 99) {
    return "./img/icon/Sun cloud hailstone.svg";
  }

  return "./img/icon/Cloud.svg";
}
function getWeatherIcon(code) {
  const isNight = document.body.classList.contains("night");

  if (code === 0) {
    return isNight ? "./img/icon/Moon.svg" : "./img/icon/Sun.svg";
  }

  if (code === 1 || code === 2) {
    return isNight
      ? "./img/icon/Moon cloud slow wind.svg"
      : "./img/icon/SunCloud.svg";
  }

  if (code === 3) {
    return isNight
      ? "./img/icon/Moon cloud slow wind.svg"
      : "./img/icon/Cloud.svg";
  }

  if (code >= 45 && code <= 48) {
    return "./img/icon/Fog.svg";
  }

  if (code >= 51 && code <= 57) {
    return isNight
      ? "./img/icon/Moon cloud little rain.svg"
      : "./img/icon/CloudlittleRain.svg";
  }

  if (code >= 61 && code <= 62) {
    return isNight
      ? "./img/icon/Moon cloud mid rain.svg"
      : "./img/icon/CloudmidRain.svg";
  }

  if (code >= 63 && code <= 67) {
    return isNight
      ? "./img/icon/Moon cloud big rain.svg"
      : "./img/icon/CloudmidRain.svg";
  }

  if (code >= 71 && code <= 73) {
    return isNight
      ? "./img/icon/Moon cloud little snow.svg"
      : "./img/icon/Big-snow.svg";
  }

  if (code >= 75 && code <= 77) {
    return isNight
      ? "./img/icon/Moon cloud mid snow.svg"
      : "./img/icon/Big-snow.svg";
  }

  if (code >= 80 && code <= 82) {
    return isNight
      ? "./img/icon/Moon cloud angled rain.svg"
      : "./img/icon/CloudAngledRain.svg";
  }

  if (code >= 85 && code <= 86) {
    return isNight
      ? "./img/icon/Moon cloud snow.svg"
      : "./img/icon/Cloud-snow.svg";
  }

  if (code === 95) {
    return isNight
      ? "./img/icon/Moon cloud zap.svg"
      : "./img/icon/Cloud3Zap.svg";
  }

  if (code === 96 || code === 99) {
    return isNight
      ? "./img/icon/Moon cloud hailstone.svg"
      : "./img/icon/Cloud3Zap.svg";
  }

  return "./img/icon/Cloud.svg";
}

function getWeatherDescription(code) {
  const isNight = document.body.classList.contains("night");

  if (code === 0) return isNight ? "صاف" : "آفتابی";
  if (code === 1) return isNight ? "عمدتاً صاف" : "عمدتاً آفتابی";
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

  document.querySelector("#temperature").textContent = Math.round(
    weatherData.temperature,
  ).toLocaleString("fa-IR");

  document.querySelector("#description").textContent = weatherData.description;

  document.querySelector("#maxTemperature").textContent = Math.round(
    weatherData.maxTemperature,
  ).toLocaleString("fa-IR");

  document.querySelector("#minTemperature").textContent = Math.round(
    weatherData.minTemperature,
  ).toLocaleString("fa-IR");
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
      Math.round(item.maxTemperature).toLocaleString("fa-IR") + "° حداکثر";

    const minTemp = document.createElement("span");
    minTemp.classList.add("forecast__min");
    minTemp.textContent =
      Math.round(item.minTemperature).toLocaleString("fa-IR") + "° حداقل";

    const temperatures = document.createElement("div");
    temperatures.classList.add("forecast__temperatures");

    temperatures.append(maxTemp, minTemp);
    forecastItem.append(day, icon, temperatures);

    forecastList.appendChild(forecastItem);
  }
}

let currentWeatherCode;

function updateWeatherIcons() {
  if (currentWeatherCode === undefined) {
    return;
  }

  document.querySelector("#current-icon").src =
    getWeatherIcon(currentWeatherCode);

  document.querySelector("#description").textContent =
    getWeatherDescription(currentWeatherCode);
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

    currentWeatherCode = data.current.weather_code;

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
        icon: getForecastIcon(data.daily.weather_code[i]),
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
      localStorage.setItem("selectedCity", city.name);
      getWeather(city);
      citySearch.value = city.name;
      cityList.hidden = true;
      document.body.classList.remove("is-search-open");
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

citySearch.value = selectedCity.name;
getWeather(selectedCity);

retryButton.addEventListener("click", function () {
  getWeather(selectedCity);
});

function getTheme(hour) {
  if (hour >= 6 && hour < 18) {
    return "day";
  } else {
    return "night";
  }
}

function updateTheme() {
  const date = new Date();
  const hour = date.getHours();

  const theme = getTheme(hour);

  document.body.classList.remove("day", "night");
  document.body.classList.add(theme);

  updateWeatherIcons();
}

updateTheme();
setInterval(updateTheme, 60000);

function showPersianDate() {
  const today = new Date();

  const date = new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(today);

  document.querySelector("#current-date").textContent = date;
}

showPersianDate();
setInterval(showPersianDate, 60000);
