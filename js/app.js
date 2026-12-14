
const weather = {
  cities: [
    {
      name: "تهران",
      temperature: 14,
      description: "باران ملایم",
      maxTemperature: 18,
      minTemperature: 11,
      icon: "./img/icon/CloudlittleRain.svg",
      forecast: [
        {
          day: "چهارشنبه",
          icon: "./img/icon/CloudlittleRain.svg",
          maxTemperature: 18,
          minTemperature: 11,
        },
        {
          day: "پنج‌شنبه",
          icon: "./img/icon/CloudmidRain.svg",
          maxTemperature: 15,
          minTemperature: 10,
        },
        {
          day: "جمعه",
          icon: "./img/icon/Cloud3Zap.svg",
          maxTemperature: 12,
          minTemperature: 7,
        },
        {
          day: "شنبه",
          icon: "./img/icon/CloudAngledRain.svg",
          maxTemperature: 9,
          minTemperature: 5,
        },
        {
          day: "یک‌شنبه",
          icon: "./img/icon/SunCloudMidRain.svg",
          maxTemperature: 14,
          minTemperature: 11,
        },
        {
          day: "دوشنبه",
          icon: "./img/icon/SunCloudHailstone.svg",
          maxTemperature: 24,
          minTemperature: 17,
        },
      ],
    },
    {
      name: "اصفهان",
      temperature: 20,
      description: "آفتابی",
      maxTemperature: 25,
      minTemperature: 14,
      icon: "./img/icon/Sun.svg",
      forecast: [
        {
          day: "چهارشنبه",
          icon: "./img/icon/Sun.svg",
          maxTemperature: 25,
          minTemperature: 14,
        },
        {
          day: "پنج‌شنبه",
          icon: "./img/icon/Cloud3Zap.svg",
          maxTemperature: 23,
          minTemperature: 13,
        },
        {
          day: "جمعه",
          icon: "./img/icon/CloudlittleRain.svg",
          maxTemperature: 21,
          minTemperature: 12,
        },
        {
          day: "شنبه",
          icon: "./img/icon/CloudmidRain.svg",
          maxTemperature: 19,
          minTemperature: 11,
        },
        {
          day: "یک‌شنبه",
          icon: "./img/icon/SunCloudHailstone.svg",
          maxTemperature: 22,
          minTemperature: 13,
        },
        {
          day: "دوشنبه",
          icon: "./img/icon/CloudAngledRain.svg",
          maxTemperature: 24,
          minTemperature: 15,
        },
      ],
    },
    {
      name: "شیراز",
      temperature: 14,
      description: "ابری همراه با رعدوبرق",
      maxTemperature: 17,
      minTemperature: 9,
      icon: "./img/icon/Cloud3Zap.svg",
      forecast: [
        {
          day: "چهارشنبه",
          icon: "./img/icon/CloudAngledRain.svg",
          maxTemperature: 20,
          minTemperature: 11,
        },
        {
          day: "پنج‌شنبه",
          icon: "./img/icon/CloudlittleRain.svg",
          maxTemperature: 18,
          minTemperature: 10,
        },
        {
          day: "جمعه",
          icon: "./img/icon/Cloud3Zap.svg",
          maxTemperature: 16,
          minTemperature: 9,
        },
        {
          day: "شنبه",
          icon: "./img/icon/SunCloud.svg",
          maxTemperature: 21,
          minTemperature: 12,
        },
        {
          day: "یک‌شنبه",
          icon: "./img/icon/Sun.svg",
          maxTemperature: 24,
          minTemperature: 14,
        },
        {
          day: "دوشنبه",
          icon: "./img/icon/SunCloud.svg",
          maxTemperature: 23,
          minTemperature: 13,
        },
      ],
    },
  ],
};

const forecastList = document.querySelector("#forecast-list");
const citySearch = document.querySelector("#city-search");
const cityList = document.querySelector("#city-list");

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

renderCurrent(weather.cities[0]);
renderForecast(weather.cities[0].forecast);
citySearch.value = weather.cities[0].name;

function renderCityOptions(searchValue = "") {
  cityList.innerHTML = "";

  const filteredCities = weather.cities.filter(function (city) {
    return city.name.includes(searchValue.trim());
  });

  if (filteredCities.length === 0) {
    const message = document.createElement("p");
    message.textContent = "شهر مورد نظر پیدا نشد";

    cityList.appendChild(message);
    cityList.hidden = false;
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
      citySearch.value = city.name;

      renderCurrent(city);
      renderForecast(city.forecast);

      cityList.hidden = true;
    });
  }

  cityList.hidden = false;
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
  }
});
