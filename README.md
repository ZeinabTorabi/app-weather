# Weather App

A simple weather app built as part of the Karyar JavaScript course. It shows today's weather card on a day-themed background, designed for a 1440px desktop layout with Persian (RTL) text.

## Features

- Day background with a gradient and layered waves
- Top bar with a city search box and the date (static for now)
- Today's weather card with an icon, temperature, description, minimum and maximum
- Weather data stored in one JavaScript object and shown on the card by the `renderCurrent` function
- Numbers displayed with Persian digits
- Vazirmatn variable font

## How It Works

The `weather` object holds four values: `temperature`, `description`, `maxTemperature` and `minTemperature`. The `renderCurrent` function takes this object, finds each element on the page with `querySelector` and puts the value in it with `textContent`.

To test it, change only the temperature in `js/app.js` and refresh the page. The temperature on the card changes and the other three values stay the same.

## Project Structure

- `index.html`: Main HTML page
- `css/style.css`: Stylesheet
- `css/fonts/webfonts/`: Vazirmatn variable font
- `img/`: Background waves and weather icons
- `js/app.js`: Weather data and render function

## Technologies

- HTML
- CSS
- JavaScript
