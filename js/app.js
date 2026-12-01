const weather = {
    temperature: 14,
    description: "باران ملایم",
    maxTemperature: 21,
    minTemperature: 17
};

function renderCurrent(weatherData) {
    document.querySelector("#temperature").textContent = weatherData.temperature.toLocaleString("fa-IR");
    document.querySelector("#description").textContent = weatherData.description;
    document.querySelector("#maxTemperature").textContent = weatherData.maxTemperature.toLocaleString("fa-IR");
    document.querySelector("#minTemperature").textContent = weatherData.minTemperature.toLocaleString("fa-IR");
}

renderCurrent(weather);
